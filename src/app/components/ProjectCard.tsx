import Image from 'next/image';
import { Project } from '../data/projects';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">
      {/* Image */}
      <div className="relative overflow-hidden h-56 bg-gray-100">
        <Image
          src={project.image || '/default-image.png'}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2 text-gray-400">{project.title}</h3>
        <p className="text-gray-600 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" className="text-purple-600 hover:underline">
              Live Demo →
            </a>
          )}
          {project.playStoreUrl && (
            <a href={project.playStoreUrl} target="_blank" className="text-green-600 hover:underline">
              Play Store →
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" className="text-gray-600 hover:underline">
              GitHub →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}