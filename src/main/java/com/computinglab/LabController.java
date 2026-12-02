package com.computinglab;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Controller
public class LabController {

    private static final List<Map<String, String>> LABS = new ArrayList<>();

    static {
        // {id, title, slug, icon, color, bgTop, category, description}
        String[][] data = {
            {"1","KidPix Studio","kidpix-studio","🎨","#FF6B6B","#FFD9E8","apps","Drag drawing tools onto the right canvas buttons and finish a digital-art task."},
            {"2","Variables & Boxes","variables-boxes","📦","#2BB8A8","#D4F5EF","coding","Drag value cards into variable boxes and track how values change."},
            {"3","AI Learning Basics","ai-learning-basics","🧠","#3BA3E8","#D6EEFF","ai","Match robots and smart assistants with what they do, then take an AI quiz."},
            {"4","Apollo Landing Save","apollo-landing-save","🚀","#55B883","#D9F7E6","hardware","Place spacecraft parts and answer space-computing questions to land safely."},
            {"5","The Smart TV","smart-tv","📺","#E59524","#FFF0CC","hardware","Match remote buttons with their jobs and explore smart-device icons."},
            {"6","Data Organization Lab","data-organization-lab","🗂️","#9B6BFF","#EAE0FF","ai","Drag text, numbers, images and records into the right data categories."},
            {"7","Web Weaver Lab","web-weaver-lab","🕷️","#E8853A","#FFE6D4","internet","Place HTML elements in the right spots and build a simple webpage."},
            {"8","Sound and Media","sound-and-media","🎵","#4D8DE8","#DCEBFF","apps","Match audio and video formats and drag media controls to their buttons."},
            {"9","Internet Guide Lab","internet-guide-lab","🧭","#E85B9C","#FFD9EC","internet","Match browser, server, router and website roles and order the steps to open a site."},
            {"10","AI Friends","ai-friends","🤖","#1FA89D","#D1F4F1","ai","Match AI helpers to their skills and pick the right tool for everyday tasks."},
            {"11","Barcode Blunder Fix","barcode-blunder-fix","🏷️","#7E5BEF","#E8E0FF","ai","Build barcodes in sequence, spot scanning errors and match barcode uses."},
            {"12","Adventure Apps Exploration","adventure-apps","📲","#F0704A","#FFE1D6","apps","Match app icons with their purposes and sort app features."},
            {"13","AI Art Studio","ai-art-studio","🖼️","#FF6B6B","#FFD9E8","ai","Drag AI-art tools into the workspace and match prompts with generated images."},
            {"14","Safe Gadget Habits","safe-gadget-habits","🛡️","#2BB8A8","#D4F5EF","internet","Drag safe-use actions onto devices and spot unsafe habits."},
            {"15","Language Families Lab","language-families-lab","💬","#3BA3E8","#D6EEFF","coding","Match programming-language logos and sort them into web, app and data families."},
            {"16","Dennis Ritchie","dennis-ritchie","👨‍💻","#55B883","#D9F7E6","people","Match Dennis Ritchie with C and Unix and arrange his big contributions."},
            {"17","Internet Introduction","internet-introduction","🌐","#E59524","#FFF0CC","internet","Match internet pictures with names and drag icons to their descriptions."},
            {"18","Binary Place Values","binary-place-values","01","#9B6BFF","#EAE0FF","coding","Drag binary digits into place-value slots and convert to decimal."},
            {"19","Antikythera Mechanism","antikythera-mechanism","⚙️","#E8853A","#FFE6D4","hardware","Drag gears into place to build an ancient computing machine."},
            {"20","Weather Tracking Lab","weather-tracking-lab","🌦️","#4D8DE8","#DCEBFF","hardware","Match weather sensors with measurements and drag data to the right displays."},
            {"21","Digital Watch Delay","digital-watch-delay","⌚","#E85B9C","#FFD9EC","hardware","Match clock parts with their jobs and order the steps of digital timekeeping."},
            {"22","Lightbot Debug Lab","lightbot-debug-lab","🧩","#1FA89D","#D1F4F1","coding","Drag instructions in order to guide a robot, then fix the buggy one."},
            {"23","Robot Helpers","robot-helpers","🦾","#7E5BEF","#E8E0FF","hardware","Match robot parts with their jobs and drag them into place."},
            {"24","Edsger Dijkstra","edsger-dijkstra","🧑‍🏫","#F0704A","#FFE1D6","people","Order algorithm steps, match Dijkstra with shortest paths and solve a route."},
            {"25","Story App Builder","story-app-builder","📖","#FF6B6B","#FFD9E8","apps","Drag story blocks into order and build a simple interactive story."},
            {"26","Drawing Adventures","drawing-adventures","✏️","#2BB8A8","#D4F5EF","apps","Match drawing tools, drag shapes and colours and finish a picture."},
            {"27","Picture Data Lab","picture-data-lab","🟦","#3BA3E8","#D6EEFF","ai","Match pixels, colours and image formats and rebuild a picture from blocks."},
            {"28","The Digital Assistant Watch","digital-assistant-watch","🔔","#55B883","#D9F7E6","apps","Match smartwatch icons and drag notification, fitness and time icons."},
            {"29","Algorithm Challenges","algorithm-challenges","🧮","#E59524","#FFF0CC","coding","Order algorithm steps, solve logic puzzles and pick the most efficient plan."},
            {"30","If Then Story Lab","if-then-story-lab","🔀","#9B6BFF","#EAE0FF","coding","Match conditions with outcomes and drag IF and THEN blocks into place."},
            {"31","Slide Rule Sandbox","slide-rule-sandbox","📏","#E8853A","#FFE6D4","hardware","Line up number scales and multiply with a virtual slide rule."},
            {"32","Digital Kindness Lab","digital-kindness-lab","💖","#4D8DE8","#DCEBFF","internet","Match online situations with kind, safe responses."},
            {"33","Ken Thompson Lab","ken-thompson","🐧","#E85B9C","#FFD9EC","people","Match Ken Thompson with Unix and arrange operating-system parts."},
            {"34","The Robot Arm Slip","robot-arm-slip","🦿","#1FA89D","#D1F4F1","hardware","Sequence robot-arm moves, find the wrong one and pick up the object."},
            {"35","Computing Project Studio","computing-project-studio","📐","#7E5BEF","#E8E0FF","coding","Drag planning, design, coding and testing cards into the right workflow."},
            {"36","Music Creation Lab","music-creation-lab","🎼","#F0704A","#FFE1D6","apps","Drag notes and sound blocks into a timeline and finish a rhythm challenge."},
            {"37","John von Neumann Lab","john-von-neumann","🏛️","#FF6B6B","#FFD9E8","people","Match CPU, memory, input and output and build the computer architecture."},
            {"38","Circuit City Lab","circuit-city-lab","🔌","#2BB8A8","#D4F5EF","hardware","Connect batteries, wires, switches and bulbs into working circuits."},
            {"39","Cyber Shield Challenge","cyber-shield-challenge","🔐","#3BA3E8","#D6EEFF","internet","Match cyber threats with protection and drag security tools into place."},
            {"40","Machine Learning Garden","machine-learning-garden","🌱","#55B883","#D9F7E6","ai","Match training data, predictions and labels and train a simple classifier."},
            {"41","Robotics Workshop","robotics-workshop","🔧","#E59524","#FFF0CC","hardware","Match parts with their uses and drag components into a robot build."},
            {"42","Sensor Safari","sensor-safari","📡","#9B6BFF","#EAE0FF","hardware","Match sensors with what they detect and place them on the right objects."},
            {"43","Sorting Speedway","sorting-speedway","🏁","#E8853A","#FFE6D4","coding","Drag cards into order and watch sorting methods animate."},
            {"44","Search Sprint","search-sprint","🔎","#4D8DE8","#DCEBFF","coding","Match search methods and hunt for a target with binary search."},
            {"45","Recursion Mountain","recursion-mountain","⛰️","#E85B9C","#FFD9EC","coding","Order recursive steps, match base cases and climb the mountain."},
            {"46","Stack Tower","stack-tower","🗼","#1FA89D","#D1F4F1","coding","Drag blocks onto a stack and practise PUSH and POP on an animated tower."},
            {"47","Capstone Creator","capstone-creator","🎓","#7E5BEF","#E8E0FF","coding","Drag components into a full system plan from requirements to testing."},
            {"48","Final Boss: Computing Challenge","final-boss","🏆","#F0704A","#FFE1D6","coding","Face mixed challenges across programming, networks, AI, security and hardware."}
        };
        for (String[] row : data) {
            Map<String, String> lab = new LinkedHashMap<>();
            lab.put("id",          row[0]);
            lab.put("title",       row[1]);
            lab.put("slug",        row[2]);
            lab.put("icon",        row[3]);
            lab.put("color",       row[4]);
            lab.put("bgTop",       row[5]);
            lab.put("category",    row[6]);
            lab.put("description", row[7]);
            LABS.add(lab);
        }
    }

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("labs", LABS);
        model.addAttribute("totalLabs", LABS.size());
        return "index";
    }

    @GetMapping("/index.html")
    public String indexHtmlRedirect() {
        return "redirect:/";
    }

    @GetMapping("/lab/{slug}")
    public String lab(@PathVariable("slug") String slug, Model model) {
        Map<String, String> found = null;
        for (Map<String, String> l : LABS) {
            if (l.get("slug").equals(slug)) {
                found = l;
                break;
            }
        }
        model.addAttribute("lab", found);
        return "lab";
    }

    @GetMapping("/api/labs")
    @ResponseBody
    public List<Map<String, String>> apiLabs() {
        return LABS;
    }

    @GetMapping("/api/lab/{slug}")
    @ResponseBody
    public Map<String, String> apiLab(@PathVariable("slug") String slug) {
        for (Map<String, String> l : LABS) {
            if (l.get("slug").equals(slug)) {
                return l;
            }
        }
        return new HashMap<>();
    }
}
