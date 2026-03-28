TECH_SKILLS = {
    "python","java","javascript","typescript","c++","c#","go","golang","rust","ruby","php","swift","kotlin","dart","scala","sql","html","css","bash",
    "react","reactjs","angular","vue","next.js","nextjs","svelte","tailwind","tailwindcss","bootstrap","redux","webpack","vite",
    "node.js","nodejs","express","fastapi","flask","django","spring","spring boot",".net","rails","nestjs",
    "mongodb","postgresql","postgres","mysql","redis","elasticsearch","dynamodb","firebase","supabase","prisma","mongoose",
    "aws","azure","gcp","docker","kubernetes","k8s","terraform","jenkins","github actions","ci/cd","nginx","linux",
    "pandas","numpy","scikit-learn","tensorflow","pytorch","keras","spark","machine learning","deep learning","nlp",
    "git","graphql","rest","restful","grpc","websocket","rabbitmq","kafka","celery",
    "flutter","react native","ios","android","swiftui",
    "jest","mocha","pytest","junit","cypress","selenium",
    "microservices","serverless","agile","system design","distributed systems",
}

class SkillExtractor:
    def extract(self, text):
        tl = text.lower()
        return sorted(set(s for s in TECH_SKILLS if s in tl))
