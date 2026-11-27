"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  FileText,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  Heart,
  Loader2,
  LogOut,
  Mail,
  PenLine,
  Save,
  User,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useRef, useState, type ChangeEvent } from "react";
import type {
  BlogPost,
  BeyondPillar,
  Education,
  Experience,
  LearningGroup,
  Profile,
  Project,
  ResearchEntry,
  SiteContent,
  Skill,
  SkillCategory,
  SocialLink,
  TimelineEntry,
  Venture,
} from "@/content/site";
import { uploadPortfolioAsset, savePortfolioContent } from "@/app/admin/actions";
import {
  AddButton,
  CheckboxField,
  EditorRow,
  Field,
  ListField,
  RemoveButton,
  SectionCard,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/admin/AdminFields";
import { cn } from "@/lib/utils";

type TabId =
  | "identity"
  | "biography"
  | "education"
  | "experience"
  | "projects"
  | "research"
  | "skills"
  | "personal"
  | "journal"
  | "contact";

const tabs: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "identity", label: "Identity", icon: User },
  { id: "biography", label: "Biography", icon: FileText },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "research", label: "Research", icon: FlaskConical },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "personal", label: "Personal", icon: Heart },
  { id: "journal", label: "Journal", icon: PenLine },
  { id: "contact", label: "Contact", icon: Mail },
];

const newProject = (): Project => ({
  slug: `project-${Date.now()}`,
  name: "New project",
  category: "Concept",
  tagline: "",
  description: "",
  status: "Concept",
  year: "Ongoing",
  cover: "support",
  accent: "accent",
  technologies: [],
  problem: "",
  solution: "",
  architecture: [],
  process: [],
  screenshots: [],
  lessons: [],
  roadmap: [],
  featured: false,
});

const newResearch = (): ResearchEntry => ({
  slug: `research-${Date.now()}`,
  title: "New research note",
  category: "Artificial Intelligence",
  summary: "",
  status: "Exploring",
  tags: [],
  updated: new Date().toISOString().slice(0, 10),
  body: "",
});

const newPost = (): BlogPost => ({
  slug: `post-${Date.now()}`,
  title: "New article",
  excerpt: "",
  category: "Notes",
  date: new Date().toISOString().slice(0, 10),
  readingTime: "4 min",
  body: "",
});

const newSkill = (): Skill => ({
  name: "New technology",
  summary: "",
  application: "",
  projects: [],
  level: "Exploring",
  status: "Exploring",
});

const newCategory = (): SkillCategory => ({
  id: `category-${Date.now()}`,
  name: "New category",
  accent: "accent",
  description: "",
  skills: [newSkill()],
});

const newVenture = (): Venture => ({
  name: "New venture",
  status: "Idea",
  summary: "",
  tags: [],
});

const newPillar = (): BeyondPillar => ({
  title: "New pillar",
  description: "",
  note: "Note",
});

const newGroup = (): LearningGroup => ({
  title: "New learning group",
  description: "",
  items: [],
});

const newTimeline = (): TimelineEntry => ({
  period: "Now",
  title: "New timeline entry",
  description: "",
  tag: "Exploration",
});

type AdminStudioProps = {
  initialContent: SiteContent;
  userEmail: string | null;
};

export function AdminStudio({ initialContent, userEmail }: AdminStudioProps) {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent>(() =>
    structuredClone(initialContent),
  );
  const [activeTab, setActiveTab] = useState<TabId>("identity");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState<"portrait" | "resume" | null>(null);
  const portraitInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const update = (mutator: (draft: SiteContent) => void) => {
    setContent((previous) => {
      const next = structuredClone(previous);
      mutator(next);
      return next;
    });
    setDirty(true);
    setSaved(false);
    setError(null);
  };

  const updateProfile = (patch: Partial<Profile>) =>
    update((draft) => Object.assign(draft.profile, patch));

  const updateEducation = (patch: Partial<Education>) =>
    update((draft) => Object.assign(draft.education, patch));

  const updateExperience = (patch: Partial<Experience>) =>
    update((draft) => Object.assign(draft.experience, patch));

  const updateProject = (index: number, patch: Partial<Project>) =>
    update((draft) => {
      const project = draft.projects[index];
      if (project) Object.assign(project, patch);
    });

  const updateResearch = (index: number, patch: Partial<ResearchEntry>) =>
    update((draft) => {
      const entry = draft.research[index];
      if (entry) Object.assign(entry, patch);
    });

  const updatePost = (index: number, patch: Partial<BlogPost>) =>
    update((draft) => {
      const post = draft.posts[index];
      if (post) Object.assign(post, patch);
    });

  const updateCategory = (index: number, patch: Partial<SkillCategory>) =>
    update((draft) => {
      const category = draft.skills[index];
      if (category) Object.assign(category, patch);
    });

  const updateSkill = (
    categoryIndex: number,
    skillIndex: number,
    patch: Partial<Skill>,
  ) =>
    update((draft) => {
      const skill = draft.skills[categoryIndex]?.skills[skillIndex];
      if (skill) Object.assign(skill, patch);
    });

  const updateVenture = (index: number, patch: Partial<Venture>) =>
    update((draft) => {
      const venture = draft.ventures[index];
      if (venture) Object.assign(venture, patch);
    });

  const updatePillar = (index: number, patch: Partial<BeyondPillar>) =>
    update((draft) => {
      const pillar = draft.beyond.pillars[index];
      if (pillar) Object.assign(pillar, patch);
    });

  const updateGroup = (index: number, patch: Partial<LearningGroup>) =>
    update((draft) => {
      const group = draft.learning.groups[index];
      if (group) Object.assign(group, patch);
    });

  const updateSocial = (index: number, patch: Partial<SocialLink>) =>
    update((draft) => {
      const social = draft.profile.socials[index];
      if (social) Object.assign(social, patch);
    });

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    const result = await savePortfolioContent(content);
    if (result.ok) {
      setSaved(true);
      setDirty(false);
      router.refresh();
    } else {
      setError(result.error);
    }
    setSaving(false);
  };

  const handleDiscard = () => {
    if (!window.confirm("Discard all unsaved changes?")) return;
    setContent(structuredClone(initialContent));
    setDirty(false);
    setSaved(false);
    setError(null);
  };

  const handleUpload = async (
    file: File | undefined,
    folder: "portrait" | "resume",
  ) => {
    if (!file) return;
    setUploading(folder);
    setError(null);
    const result = await uploadPortfolioAsset(file, folder);
    if (result.ok && result.url) {
      update((draft) => {
        if (folder === "portrait") draft.profile.portrait = result.url!;
        else draft.profile.resumeUrl = result.url!;
      });
    } else {
      setError(result.error ?? "The upload failed.");
    }
    setUploading(null);
    if (portraitInputRef.current) portraitInputRef.current.value = "";
    if (resumeInputRef.current) resumeInputRef.current.value = "";
  };

  const onPortraitChange = (event: ChangeEvent<HTMLInputElement>) => {
    void handleUpload(event.target.files?.[0], "portrait");
  };

  const onResumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    void handleUpload(event.target.files?.[0], "resume");
  };

  const renderIdentity = () => (
    <div className="space-y-4">
      <SectionCard
        title="Profile"
        description="The public identity used in the hero, navigation, footer, metadata, and generated resume."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <TextField
              value={content.profile.name}
              onChange={(name) => updateProfile({ name })}
            />
          </Field>
          <Field label="First name">
            <TextField
              value={content.profile.firstName}
              onChange={(firstName) => updateProfile({ firstName })}
            />
          </Field>
          <Field label="Location">
            <TextField
              value={content.profile.location}
              onChange={(location) => updateProfile({ location })}
            />
          </Field>
          <Field label="Availability label">
            <TextField
              value={content.profile.availability}
              onChange={(availability) => updateProfile({ availability })}
            />
          </Field>
          <Field label="Email">
            <TextField
              value={content.profile.email}
              onChange={(email) => updateProfile({ email })}
              type="email"
            />
          </Field>
          <Field label="Resume URL" hint="Leave as /api/resume to generate from content.">
            <TextField
              value={content.profile.resumeUrl}
              onChange={(resumeUrl) => updateProfile({ resumeUrl })}
            />
          </Field>
        </div>

        <Field label="Headline">
          <TextField
            value={content.profile.headline}
            onChange={(headline) => updateProfile({ headline })}
          />
        </Field>

        <Field label="Short introduction">
          <TextAreaField
            value={content.profile.intro}
            onChange={(intro) => updateProfile({ intro })}
            rows={4}
          />
        </Field>

        <Field label="Short biography">
          <TextAreaField
            value={content.profile.shortBio}
            onChange={(shortBio) => updateProfile({ shortBio })}
            rows={3}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
          <div className="rounded-xl border border-line bg-background/40 p-4">
            <p className="admin-label">Portrait</p>
            <div className="mt-2 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={content.profile.portrait}
                alt="Portrait preview"
                className="h-16 w-16 rounded-xl border border-line object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-[8px] uppercase tracking-[0.12em] text-muted/60">
                  {content.profile.portrait}
                </p>
                <input
                  ref={portraitInputRef}
                  type="file"
                  accept="image/*"
                  onChange={onPortraitChange}
                  disabled={uploading !== null}
                  className="mt-2 block w-full text-[10px] text-muted file:mr-2 file:rounded-full file:border file:border-line file:bg-background file:px-3 file:py-1.5 file:text-[10px] file:text-foreground"
                />
              </div>
            </div>
            <p className="mt-2 text-[10px] leading-5 text-muted/60">
              Upload to Supabase Storage or paste a public URL in the profile data.
              {uploading === "portrait" ? " Uploading..." : ""}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-background/40 p-4">
            <p className="admin-label">Resume file</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-line text-muted">
                <FileText className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-[8px] uppercase tracking-[0.12em] text-muted/60">
                  {content.profile.resumeUrl}
                </p>
                <input
                  ref={resumeInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={onResumeChange}
                  disabled={uploading !== null}
                  className="mt-2 block w-full text-[10px] text-muted file:mr-2 file:rounded-full file:border file:border-line file:bg-background file:px-3 file:py-1.5 file:text-[10px] file:text-foreground"
                />
              </div>
            </div>
            <p className="mt-2 text-[10px] leading-5 text-muted/60">
              Optional. If no file is uploaded, the generated PDF at /api/resume is
              used.{uploading === "resume" ? " Uploading..." : ""}
            </p>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Social links"
        description="Professional links shown in the hero, contact section, and footer."
        action={
          <AddButton
            onClick={() =>
              update((draft) => {
                draft.profile.socials.push({
                  label: "New link",
                  url: "https://",
                  icon: "other",
                });
              })
            }
          >
            Add link
          </AddButton>
        }
      >
        {content.profile.socials.map((social, index) => (
          <div
            key={`${social.label}-${index}`}
            className="grid gap-3 rounded-xl border border-line bg-background/30 p-4 sm:grid-cols-[1fr_1.5fr_0.8fr_auto]"
          >
            <TextField
              value={social.label}
              onChange={(label) => updateSocial(index, { label })}
              placeholder="Label"
            />
            <TextField
              value={social.url}
              onChange={(url) => updateSocial(index, { url })}
              placeholder="https://"
            />
            <SelectField
              label="Icon"
              value={social.icon}
              onChange={(icon) =>
                updateSocial(index, { icon: icon as SocialLink["icon"] })
              }
              options={["github", "linkedin", "mail", "x", "other"]}
            />
            <div className="flex items-end">
              <RemoveButton
                onClick={() =>
                  update((draft) => {
                    draft.profile.socials.splice(index, 1);
                  })
                }
              />
            </div>
          </div>
        ))}
      </SectionCard>
    </div>
  );

  const renderBiography = () => (
    <div className="space-y-4">
      <SectionCard title="Biography">
        <Field label="Section title">
          <TextField
            value={content.about.title}
            onChange={(title) =>
              update((draft) => {
                draft.about.title = title;
              })
            }
          />
        </Field>
        <ListField
          label="Paragraphs"
          value={content.about.paragraphs}
          onChange={(paragraphs) =>
            update((draft) => {
              draft.about.paragraphs = paragraphs;
            })
          }
          rows={8}
          hint="Each paragraph is separated by a blank line."
        />
        <Field label="Personal philosophy">
          <TextAreaField
            value={content.about.philosophy}
            onChange={(philosophy) =>
              update((draft) => {
                draft.about.philosophy = philosophy;
              })
            }
            rows={3}
          />
        </Field>
        <ListField
          label="Career ambitions"
          value={content.about.ambitions}
          onChange={(ambitions) =>
            update((draft) => {
              draft.about.ambitions = ambitions;
            })
          }
        />
        <ListField
          label="Areas of curiosity"
          value={content.about.curiosity}
          onChange={(curiosity) =>
            update((draft) => {
              draft.about.curiosity = curiosity;
            })
          }
        />
      </SectionCard>

      <SectionCard
        title="Biography timeline"
        description="Interactive timeline entries on the About section."
        action={
          <AddButton
            onClick={() =>
              update((draft) => {
                draft.about.timeline.push(newTimeline());
              })
            }
          >
            Add entry
          </AddButton>
        }
      >
        {content.about.timeline.map((entry, index) => (
          <EditorRow
            key={`${entry.title}-${index}`}
            index={index}
            title={entry.title}
            action={
              <RemoveButton
                onClick={() =>
                  update((draft) => {
                    draft.about.timeline.splice(index, 1);
                  })
                }
              />
            }
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Period">
                <TextField
                  value={entry.period}
                  onChange={(period) =>
                    update((draft) => {
                      const item = draft.about.timeline[index];
                      if (item) item.period = period;
                    })
                  }
                />
              </Field>
              <Field label="Tag">
                <TextField
                  value={entry.tag}
                  onChange={(tag) =>
                    update((draft) => {
                      const item = draft.about.timeline[index];
                      if (item) item.tag = tag;
                    })
                  }
                />
              </Field>
              <Field label="Title">
                <TextField
                  value={entry.title}
                  onChange={(title) =>
                    update((draft) => {
                      const item = draft.about.timeline[index];
                      if (item) item.title = title;
                    })
                  }
                />
              </Field>
            </div>
            <Field label="Description">
              <TextAreaField
                value={entry.description}
                onChange={(description) =>
                  update((draft) => {
                    const item = draft.about.timeline[index];
                    if (item) item.description = description;
                  })
                }
                rows={3}
              />
            </Field>
          </EditorRow>
        ))}
      </SectionCard>
    </div>
  );

  const renderEducation = () => (
    <SectionCard
      title="Education"
      description="Academic background shown in the Experience section and generated resume."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Institution">
          <TextField
            value={content.education.institution}
            onChange={(institution) => updateEducation({ institution })}
          />
        </Field>
        <Field label="Department">
          <TextField
            value={content.education.department}
            onChange={(department) => updateEducation({ department })}
          />
        </Field>
        <Field label="Academic level">
          <TextField
            value={content.education.level}
            onChange={(level) => updateEducation({ level })}
          />
        </Field>
        <Field label="Period">
          <TextField
            value={content.education.period}
            onChange={(period) => updateEducation({ period })}
          />
        </Field>
      </div>

      <ListField
        label="Academic interests"
        value={content.education.interests}
        onChange={(interests) => updateEducation({ interests })}
      />
      <ListField
        label="Relevant coursework"
        value={content.education.coursework}
        onChange={(coursework) => updateEducation({ coursework })}
      />
      <ListField
        label="Academic projects"
        value={content.education.projects}
        onChange={(projects) => updateEducation({ projects })}
      />
      <ListField
        label="Achievements & certifications"
        value={content.education.achievements}
        onChange={(achievements) => updateEducation({ achievements })}
        hint="Only add verified achievements. Leave placeholders if not yet available."
      />
    </SectionCard>
  );

  const renderExperience = () => (
    <SectionCard
      title="Experience"
      description="Professional exposure at NEXIM Bank. Only add confirmed details."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company">
          <TextField
            value={content.experience.company}
            onChange={(company) => updateExperience({ company })}
          />
        </Field>
        <Field label="Department">
          <TextField
            value={content.experience.department}
            onChange={(department) => updateExperience({ department })}
          />
        </Field>
        <Field label="Role">
          <TextField
            value={content.experience.role}
            onChange={(role) => updateExperience({ role })}
          />
        </Field>
        <Field label="Duration">
          <TextField
            value={content.experience.duration}
            onChange={(duration) => updateExperience({ duration })}
          />
        </Field>
        <Field label="Location">
          <TextField
            value={content.experience.location}
            onChange={(location) => updateExperience({ location })}
          />
        </Field>
      </div>

      <Field label="Summary">
        <TextAreaField
          value={content.experience.summary}
          onChange={(summary) => updateExperience({ summary })}
          rows={3}
        />
      </Field>

      <ListField
        label="Responsibilities"
        value={content.experience.responsibilities}
        onChange={(responsibilities) => updateExperience({ responsibilities })}
      />
      <ListField
        label="Technical exposure"
        value={content.experience.technicalExposure}
        onChange={(technicalExposure) => updateExperience({ technicalExposure })}
      />
      <ListField
        label="Projects"
        value={content.experience.projects}
        onChange={(projects) => updateExperience({ projects })}
      />
      <ListField
        label="Lessons learned"
        value={content.experience.lessons}
        onChange={(lessons) => updateExperience({ lessons })}
      />
    </SectionCard>
  );

  const renderProjects = () => (
    <SectionCard
      title="Projects"
      description="Each project powers its card, filter, case-study page, and generated resume."
      action={
        <AddButton
          onClick={() =>
            update((draft) => {
              draft.projects.push(newProject());
            })
          }
        >
          Add project
        </AddButton>
      }
    >
      {content.projects.map((project, index) => (
        <EditorRow
          key={`${project.slug}-${index}`}
          index={index}
          title={project.name}
          action={
            <RemoveButton
              onClick={() =>
                update((draft) => {
                  draft.projects.splice(index, 1);
                })
              }
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Name">
              <TextField
                value={project.name}
                onChange={(name) => updateProject(index, { name })}
              />
            </Field>
            <Field label="Slug" hint="Used in /projects/[slug]">
              <TextField
                value={project.slug}
                onChange={(slug) => updateProject(index, { slug })}
              />
            </Field>
            <Field label="Category">
              <TextField
                value={project.category}
                onChange={(category) => updateProject(index, { category })}
              />
            </Field>
            <Field label="Status">
              <SelectField
                label="Status"
                value={project.status}
                onChange={(status) =>
                  updateProject(index, {
                    status: status as Project["status"],
                  })
                }
                options={[
                  "Concept",
                  "Prototype",
                  "In development",
                  "Research",
                  "Completed",
                ]}
              />
            </Field>
            <Field label="Year / period">
              <TextField
                value={project.year}
                onChange={(year) => updateProject(index, { year })}
              />
            </Field>
            <Field label="Cover style">
              <SelectField
                label="Cover"
                value={project.cover}
                onChange={(cover) => updateProject(index, { cover })}
                options={[
                  "syntrix",
                  "votechain",
                  "offixen",
                  "nexmarket",
                  "blockmed",
                  "vyrax",
                  "support",
                ]}
              />
            </Field>
            <Field label="Accent">
              <SelectField
                label="Accent"
                value={project.accent}
                onChange={(accent) =>
                  updateProject(index, {
                    accent: accent as Project["accent"],
                  })
                }
                options={["accent", "cyan", "emerald", "violet"]}
              />
            </Field>
            <div className="flex items-end">
              <CheckboxField
                label="Featured"
                checked={project.featured}
                onChange={(featured) => updateProject(index, { featured })}
                description="Show as a featured project on the homepage."
              />
            </div>
          </div>

          <Field label="Tagline">
            <TextField
              value={project.tagline}
              onChange={(tagline) => updateProject(index, { tagline })}
            />
          </Field>

          <Field label="Description">
            <TextAreaField
              value={project.description}
              onChange={(description) => updateProject(index, { description })}
              rows={4}
            />
          </Field>

          <ListField
            label="Technologies"
            value={project.technologies}
            onChange={(technologies) => updateProject(index, { technologies })}
            rows={3}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Problem statement">
              <TextAreaField
                value={project.problem}
                onChange={(problem) => updateProject(index, { problem })}
                rows={5}
              />
            </Field>
            <Field label="Proposed solution">
              <TextAreaField
                value={project.solution}
                onChange={(solution) => updateProject(index, { solution })}
                rows={5}
              />
            </Field>
          </div>

          <ListField
            label="Architecture layers"
            value={project.architecture}
            onChange={(architecture) => updateProject(index, { architecture })}
          />
          <ListField
            label="Development process"
            value={project.process}
            onChange={(process) => updateProject(index, { process })}
          />
          <ListField
            label="Screenshots (URLs, one per line)"
            value={project.screenshots}
            onChange={(screenshots) => updateProject(index, { screenshots })}
            rows={3}
          />
          <ListField
            label="Lessons learned"
            value={project.lessons}
            onChange={(lessons) => updateProject(index, { lessons })}
          />
          <ListField
            label="Future roadmap"
            value={project.roadmap}
            onChange={(roadmap) => updateProject(index, { roadmap })}
          />
        </EditorRow>
      ))}
    </SectionCard>
  );

  const renderResearch = () => (
    <SectionCard
      title="Research lab"
      description="Research notes power the lab index, individual pages, and the portfolio assistant."
      action={
        <AddButton
          onClick={() =>
            update((draft) => {
              draft.research.push(newResearch());
            })
          }
        >
          Add note
        </AddButton>
      }
    >
      {content.research.map((entry, index) => (
        <EditorRow
          key={`${entry.slug}-${index}`}
          index={index}
          title={entry.title}
          action={
            <RemoveButton
              onClick={() =>
                update((draft) => {
                  draft.research.splice(index, 1);
                })
              }
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Title">
              <TextField
                value={entry.title}
                onChange={(title) => updateResearch(index, { title })}
              />
            </Field>
            <Field label="Slug">
              <TextField
                value={entry.slug}
                onChange={(slug) => updateResearch(index, { slug })}
              />
            </Field>
            <Field label="Category">
              <TextField
                value={entry.category}
                onChange={(category) => updateResearch(index, { category })}
              />
            </Field>
            <Field label="Status">
              <SelectField
                label="Status"
                value={entry.status}
                onChange={(status) =>
                  updateResearch(index, {
                    status: status as ResearchEntry["status"],
                  })
                }
                options={["Exploring", "Ongoing", "Published", "Archived"]}
              />
            </Field>
            <Field label="Updated date">
              <TextField
                value={entry.updated}
                onChange={(updated) => updateResearch(index, { updated })}
                type="date"
              />
            </Field>
          </div>
          <Field label="Summary">
            <TextAreaField
              value={entry.summary}
              onChange={(summary) => updateResearch(index, { summary })}
              rows={3}
            />
          </Field>
          <ListField
            label="Tags"
            value={entry.tags}
            onChange={(tags) => updateResearch(index, { tags })}
            rows={2}
          />
          <Field label="Body" hint="Use ## for headings and blank lines for paragraphs.">
            <TextAreaField
              value={entry.body}
              onChange={(body) => updateResearch(index, { body })}
              rows={12}
              className="font-mono text-[11px] leading-6"
            />
          </Field>
        </EditorRow>
      ))}
    </SectionCard>
  );

  const renderSkills = () => (
    <SectionCard
      title="Technical expertise"
      description="Categories and skills power the constellation, cards, detail modal, and assistant answers."
      action={
        <AddButton
          onClick={() =>
            update((draft) => {
              draft.skills.push(newCategory());
            })
          }
        >
          Add category
        </AddButton>
      }
    >
      {content.skills.map((category, categoryIndex) => (
        <EditorRow
          key={`${category.id}-${categoryIndex}`}
          index={categoryIndex}
          title={category.name}
          action={
            <RemoveButton
              onClick={() =>
                update((draft) => {
                  draft.skills.splice(categoryIndex, 1);
                })
              }
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Name">
              <TextField
                value={category.name}
                onChange={(name) => updateCategory(categoryIndex, { name })}
              />
            </Field>
            <Field label="ID">
              <TextField
                value={category.id}
                onChange={(id) => updateCategory(categoryIndex, { id })}
              />
            </Field>
            <Field label="Accent">
              <SelectField
                label="Accent"
                value={category.accent}
                onChange={(accent) =>
                  updateCategory(categoryIndex, {
                    accent: accent as SkillCategory["accent"],
                  })
                }
                options={["accent", "cyan", "emerald"]}
              />
            </Field>
          </div>
          <Field label="Description">
            <TextAreaField
              value={category.description}
              onChange={(description) =>
                updateCategory(categoryIndex, { description })
              }
              rows={2}
            />
          </Field>

          <div className="rounded-xl border border-line bg-background/30 p-3">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">Skills in this category</p>
              <AddButton
                onClick={() =>
                  update((draft) => {
                    draft.skills[categoryIndex]?.skills.push(newSkill());
                  })
                }
              >
                Add skill
              </AddButton>
            </div>
            <div className="space-y-3">
              {category.skills.map((skill, skillIndex) => (
                <EditorRow
                  key={`${skill.name}-${skillIndex}`}
                  index={skillIndex}
                  title={skill.name}
                  action={
                    <RemoveButton
                      onClick={() =>
                        update((draft) => {
                          draft.skills[categoryIndex]?.skills.splice(
                            skillIndex,
                            1,
                          );
                        })
                      }
                    />
                  }
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Name">
                      <TextField
                        value={skill.name}
                        onChange={(name) =>
                          updateSkill(categoryIndex, skillIndex, { name })
                        }
                      />
                    </Field>
                    <Field label="Level">
                      <SelectField
                        label="Level"
                        value={skill.level}
                        onChange={(level) =>
                          updateSkill(categoryIndex, skillIndex, {
                            level: level as Skill["level"],
                          })
                        }
                        options={[
                          "Foundational",
                          "Working knowledge",
                          "Learning",
                          "Exploring",
                        ]}
                      />
                    </Field>
                  </div>
                  <Field label="Summary">
                    <TextAreaField
                      value={skill.summary}
                      onChange={(summary) =>
                        updateSkill(categoryIndex, skillIndex, { summary })
                      }
                      rows={2}
                    />
                  </Field>
                  <Field label="Practical application">
                    <TextAreaField
                      value={skill.application}
                      onChange={(application) =>
                        updateSkill(categoryIndex, skillIndex, { application })
                      }
                      rows={3}
                    />
                  </Field>
                  <ListField
                    label="Related projects"
                    value={skill.projects}
                    onChange={(projects) =>
                      updateSkill(categoryIndex, skillIndex, { projects })
                    }
                    rows={2}
                  />
                  <Field label="Current learning status">
                    <TextField
                      value={skill.status}
                      onChange={(status) =>
                        updateSkill(categoryIndex, skillIndex, { status })
                      }
                    />
                  </Field>
                </EditorRow>
              ))}
            </div>
          </div>
        </EditorRow>
      ))}
    </SectionCard>
  );

  const renderPersonal = () => (
    <div className="space-y-4">
      <SectionCard
        title="Beyond technology"
        description="The editorial personal section. Only add hobbies and details you actually want to share."
      >
        <Field label="Introduction">
          <TextAreaField
            value={content.beyond.intro}
            onChange={(intro) =>
              update((draft) => {
                draft.beyond.intro = intro;
              })
            }
            rows={3}
          />
        </Field>
        <ListField
          label="Gallery image URLs"
          value={content.beyond.gallery}
          onChange={(gallery) =>
            update((draft) => {
              draft.beyond.gallery = gallery;
            })
          }
          rows={3}
          hint="One public image URL per line. Leave empty to show the unfinished archive state."
        />

        <div className="rounded-xl border border-line bg-background/30 p-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">Pillars</p>
            <AddButton
              onClick={() =>
                update((draft) => {
                  draft.beyond.pillars.push(newPillar());
                })
              }
            >
              Add pillar
            </AddButton>
          </div>
          <div className="space-y-3">
            {content.beyond.pillars.map((pillar, index) => (
              <EditorRow
                key={`${pillar.title}-${index}`}
                index={index}
                title={pillar.title}
                action={
                  <RemoveButton
                    onClick={() =>
                      update((draft) => {
                        draft.beyond.pillars.splice(index, 1);
                      })
                    }
                  />
                }
              >
                <Field label="Title">
                  <TextField
                    value={pillar.title}
                    onChange={(title) => updatePillar(index, { title })}
                  />
                </Field>
                <Field label="Description">
                  <TextAreaField
                    value={pillar.description}
                    onChange={(description) =>
                      updatePillar(index, { description })
                    }
                    rows={3}
                  />
                </Field>
                <Field label="Note">
                  <TextField
                    value={pillar.note}
                    onChange={(note) => updatePillar(index, { note })}
                  />
                </Field>
              </EditorRow>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Learning journey"
        description="The learning dashboard groups and items."
        action={
          <AddButton
            onClick={() =>
              update((draft) => {
                draft.learning.groups.push(newGroup());
              })
            }
          >
            Add group
          </AddButton>
        }
      >
        <Field label="Introduction">
          <TextAreaField
            value={content.learning.intro}
            onChange={(intro) =>
              update((draft) => {
                draft.learning.intro = intro;
              })
            }
            rows={2}
          />
        </Field>
        <div className="space-y-3">
          {content.learning.groups.map((group, index) => (
            <EditorRow
              key={`${group.title}-${index}`}
              index={index}
              title={group.title}
              action={
                <RemoveButton
                  onClick={() =>
                    update((draft) => {
                      draft.learning.groups.splice(index, 1);
                    })
                  }
                />
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title">
                  <TextField
                    value={group.title}
                    onChange={(title) => updateGroup(index, { title })}
                  />
                </Field>
                <Field label="Description">
                  <TextField
                    value={group.description}
                    onChange={(description) =>
                      updateGroup(index, { description })
                    }
                  />
                </Field>
              </div>
              <ListField
                label="Items"
                value={group.items}
                onChange={(items) => updateGroup(index, { items })}
              />
            </EditorRow>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Ventures"
        description="Entrepreneurship and innovation concepts."
        action={
          <AddButton
            onClick={() =>
              update((draft) => {
                draft.ventures.push(newVenture());
              })
            }
          >
            Add venture
          </AddButton>
        }
      >
        {content.ventures.map((venture, index) => (
          <EditorRow
            key={`${venture.name}-${index}`}
            index={index}
            title={venture.name}
            action={
              <RemoveButton
                onClick={() =>
                  update((draft) => {
                    draft.ventures.splice(index, 1);
                  })
                }
              />
            }
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Name">
                <TextField
                  value={venture.name}
                  onChange={(name) => updateVenture(index, { name })}
                />
              </Field>
              <Field label="Status">
                <SelectField
                  label="Status"
                  value={venture.status}
                  onChange={(status) =>
                    updateVenture(index, {
                      status: status as Venture["status"],
                    })
                  }
                  options={["Idea", "Concept", "Experiment"]}
                />
              </Field>
            </div>
            <Field label="Summary">
              <TextAreaField
                value={venture.summary}
                onChange={(summary) => updateVenture(index, { summary })}
                rows={3}
              />
            </Field>
            <ListField
              label="Tags"
              value={venture.tags}
              onChange={(tags) => updateVenture(index, { tags })}
              rows={2}
            />
          </EditorRow>
        ))}
      </SectionCard>
    </div>
  );

  const renderJournal = () => (
    <SectionCard
      title="Journal"
      description="Articles power the journal index and individual article pages."
      action={
        <AddButton
          onClick={() =>
            update((draft) => {
              draft.posts.push(newPost());
            })
          }
        >
          Add article
        </AddButton>
      }
    >
      {content.posts.map((post, index) => (
        <EditorRow
          key={`${post.slug}-${index}`}
          index={index}
          title={post.title}
          action={
            <RemoveButton
              onClick={() =>
                update((draft) => {
                  draft.posts.splice(index, 1);
                })
              }
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Title">
              <TextField
                value={post.title}
                onChange={(title) => updatePost(index, { title })}
              />
            </Field>
            <Field label="Slug">
              <TextField
                value={post.slug}
                onChange={(slug) => updatePost(index, { slug })}
              />
            </Field>
            <Field label="Category">
              <TextField
                value={post.category}
                onChange={(category) => updatePost(index, { category })}
              />
            </Field>
            <Field label="Date">
              <TextField
                value={post.date}
                onChange={(date) => updatePost(index, { date })}
                type="date"
              />
            </Field>
            <Field label="Reading time">
              <TextField
                value={post.readingTime}
                onChange={(readingTime) => updatePost(index, { readingTime })}
                placeholder="4 min"
              />
            </Field>
          </div>
          <Field label="Excerpt">
            <TextAreaField
              value={post.excerpt}
              onChange={(excerpt) => updatePost(index, { excerpt })}
              rows={3}
            />
          </Field>
          <Field label="Body" hint="Use ## for headings and blank lines for paragraphs.">
            <TextAreaField
              value={post.body}
              onChange={(body) => updatePost(index, { body })}
              rows={14}
              className="font-mono text-[11px] leading-6"
            />
          </Field>
        </EditorRow>
      ))}
    </SectionCard>
  );

  const renderContact = () => (
    <SectionCard
      title="Contact"
      description="Contact form copy and the email address used across the site."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email">
          <TextField
            value={content.contact.email}
            onChange={(email) =>
              update((draft) => {
                draft.contact.email = email;
                draft.profile.email = email;
              })
            }
            type="email"
          />
        </Field>
        <Field label="Section title">
          <TextField
            value={content.contact.title}
            onChange={(title) =>
              update((draft) => {
                draft.contact.title = title;
              })
            }
          />
        </Field>
      </div>
      <Field label="Description">
        <TextAreaField
          value={content.contact.description}
          onChange={(description) =>
            update((draft) => {
              draft.contact.description = description;
            })
          }
          rows={3}
        />
      </Field>
      <Field label="Collaboration invitation">
        <TextAreaField
          value={content.contact.collaboration}
          onChange={(collaboration) =>
            update((draft) => {
              draft.contact.collaboration = collaboration;
            })
          }
          rows={3}
        />
      </Field>
      <Field label="Project inquiry prompt">
        <TextAreaField
          value={content.contact.inquiry}
          onChange={(inquiry) =>
            update((draft) => {
              draft.contact.inquiry = inquiry;
            })
          }
          rows={3}
        />
      </Field>
      <Field label="Form note (admin only)">
        <TextAreaField
          value={content.contact.formNote}
          onChange={(formNote) =>
            update((draft) => {
              draft.contact.formNote = formNote;
            })
          }
          rows={2}
        />
      </Field>
    </SectionCard>
  );

  const renderTab = () => {
    switch (activeTab) {
      case "identity":
        return renderIdentity();
      case "biography":
        return renderBiography();
      case "education":
        return renderEducation();
      case "experience":
        return renderExperience();
      case "projects":
        return renderProjects();
      case "research":
        return renderResearch();
      case "skills":
        return renderSkills();
      case "personal":
        return renderPersonal();
      case "journal":
        return renderJournal();
      case "contact":
        return renderContact();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-line bg-background/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 font-display text-xs"
              aria-label="Back to portfolio"
            >
              AS
            </Link>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Admin studio</p>
              <p className="truncate font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                {userEmail ?? "Private workspace"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[11px] text-muted transition hover:border-accent/50 hover:text-foreground sm:flex"
            >
              <ArrowUpRight className="h-3.5 w-3.5" /> Preview site
            </Link>
            <form action="/admin/logout" method="post">
              <button
                type="submit"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-red-500/40 hover:text-red-300"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </form>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving || !dirty}
              className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[11px] font-medium text-background transition hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving
                </>
              ) : saved && !dirty ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Saved
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" /> Save changes
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="container-x py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                dirty ? "bg-amber-400" : "bg-emerald",
              )}
            />
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              {dirty ? "Unsaved changes" : "All changes saved"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDiscard}
              disabled={!dirty}
              className="rounded-full border border-line px-3.5 py-2 text-[10px] text-muted transition hover:border-accent/50 hover:text-foreground disabled:opacity-40"
            >
              Discard changes
            </button>
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[10px] text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              <ArrowLeft className="h-3 w-3" /> View site
            </Link>
          </div>
        </div>

        {error ? (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
            {error}
          </div>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
          <aside>
            <nav
              className="flex gap-1 overflow-x-auto no-scrollbar rounded-2xl border border-line bg-surface/40 p-1.5 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible"
              aria-label="Admin sections"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[11px] transition lg:w-full",
                      isActive
                        ? "bg-accent/10 text-foreground"
                        : "text-muted hover:bg-background/50 hover:text-foreground",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0">{renderTab()}</div>
        </div>
      </div>
    </div>
  );
}