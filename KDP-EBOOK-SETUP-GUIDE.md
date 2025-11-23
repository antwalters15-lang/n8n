# FREE Amazon KDP Ebook Generator - Complete Setup Guide

## 🎉 What This Workflow Does

This n8n workflow uses **100% FREE AI services** to generate:
- ✅ Complete ebooks (8+ chapters, 12,000+ words)
- ✅ Professional book covers using AI image generation
- ✅ KDP-ready HTML format
- ✅ All metadata and formatting for Amazon publishing

**Total Cost: $0** - Uses only free tier APIs!

---

## 📋 Prerequisites

### 1. n8n Installation
You need n8n running locally or on a server. Choose one:

**Option A: Run n8n locally with Docker**
```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```
Then open: http://localhost:5678

**Option B: Run n8n with npm**
```bash
npm install n8n -g
n8n
```
Then open: http://localhost:5678

**Option C: Use n8n Cloud**
- Go to https://n8n.io/
- Sign up for free account
- Access your hosted n8n instance

### 2. HuggingFace Account (FREE)

**Why needed?** For AI text and image generation APIs.

**Sign up:**
1. Go to https://huggingface.co/join
2. Create free account (no credit card required)
3. Verify your email

**Get your API token:**
1. Go to https://huggingface.co/settings/tokens
2. Click "New token"
3. Name it "n8n-ebook-generator"
4. Select role: "read"
5. Click "Generate"
6. Copy the token (starts with `hf_...`)
7. **IMPORTANT:** Save this token securely!

**Free Tier Limits:**
- ~100-200 requests per hour
- Sufficient for 1-2 ebooks per hour
- No credit card required
- No expiration

---

## 🚀 Installation Steps

### Step 1: Import the Workflow

1. **Download the workflow file:**
   - File: `kdp-ebook-generator-workflow.json`
   - Located in this repository

2. **Import into n8n:**
   - Open n8n in your browser
   - Click "Workflows" in the left sidebar
   - Click the "+" button or "Add workflow"
   - Click the "..." menu (three dots, top right)
   - Select "Import from File"
   - Choose `kdp-ebook-generator-workflow.json`
   - Click "Import"

3. **Save the workflow:**
   - Click "Save" button (top right)
   - Workflow is now installed!

### Step 2: Configure Your Settings

1. **Open the "Configure Ebook Settings" node:**
   - Click on the second node in the workflow
   - You'll see these settings:

2. **Update these values:**

```javascript
bookTopic: "YOUR BOOK TOPIC HERE"
// Examples:
// "Productivity Hacks for Remote Workers"
// "Beginner's Guide to Investing"
// "Healthy Meal Prep for Busy People"
// "Social Media Marketing for Small Business"

genre: "YOUR GENRE HERE"
// Examples:
// "Self-Help"
// "Business & Money"
// "Health & Fitness"
// "Technology"
// "Cooking"

numberOfChapters: 8
// Recommended: 8-12 chapters
// Minimum: 5 chapters
// Maximum: 15 chapters (takes longer)

wordsPerChapter: 1500
// Recommended: 1200-1800 words
// Total book length = chapters × words per chapter
// Example: 8 chapters × 1500 words = 12,000 word book

authorName: "Your Name"
// Your name or pen name
// This appears on the cover and in the book

huggingfaceToken: "hf_YOUR_TOKEN_HERE"
// Paste your HuggingFace API token here
// Get it from: https://huggingface.co/settings/tokens
```

3. **Click "Save"** after making changes

### Step 3: Test the Workflow

1. **Start a test run:**
   - Click "Test workflow" button (top right)
   - The workflow will start executing

2. **Watch the progress:**
   - You'll see each node light up as it executes
   - "Track Progress" node shows which chapter is being generated
   - Takes ~2-5 minutes for an 8-chapter book

3. **Monitor execution:**
   - Green checkmarks = successful
   - Red X = error (check node for details)
   - Progress updates show: "Chapter 1/8 complete (1,487 words)"

4. **Wait for completion:**
   - The workflow processes one chapter at a time
   - 15-second delay between chapters (respects free API limits)
   - Final node: "✅ Ebook Generation Complete!"

---

## 📖 Using Your Generated Ebook

### Step 1: Download the Ebook Content

1. **View execution results:**
   - Click on the last node: "✅ Ebook Generation Complete!"
   - Click "Output" tab at the bottom
   - You'll see the complete ebook data

2. **Copy the HTML content:**
   - Look for the `htmlContent` field
   - This contains your complete ebook in HTML format
   - Copy the entire HTML content

3. **Save as HTML file:**
   - Open a text editor (Notepad, VS Code, etc.)
   - Paste the HTML content
   - Save as: `my-ebook.html`
   - Make sure to use `.html` extension

### Step 2: Download the Cover Image

1. **Find the cover image:**
   - In the execution results
   - Look in "Generate Book Cover (FREE)" node output
   - Click on the image preview

2. **Save the cover:**
   - Right-click on the image
   - Select "Save image as..."
   - Save as: `my-ebook-cover.png`
   - Use PNG format for best quality

### Step 3: Convert to Kindle Format

**Option A: Using Kindle Create (Recommended - FREE)**

1. **Download Kindle Create:**
   - Go to https://kdp.amazon.com/en_US/help/topic/G202131100
   - Download for Windows or Mac
   - Install the application

2. **Import your ebook:**
   - Open Kindle Create
   - Click "New Project from File"
   - Select "eBook"
   - Choose your `my-ebook.html` file
   - Click "Open"

3. **Customize formatting:**
   - Kindle Create will import your content
   - Review chapter breaks
   - Adjust fonts if needed (optional)
   - Preview on different devices

4. **Export for KDP:**
   - Click "File" → "Export"
   - Save as `.kpf` (Kindle Package Format)
   - This is what you'll upload to KDP

**Option B: Using Calibre (Alternative - FREE)**

1. **Download Calibre:**
   - Go to https://calibre-ebook.com/download
   - Download and install

2. **Convert HTML to EPUB:**
   - Open Calibre
   - Click "Add books"
   - Select your `my-ebook.html` file
   - Select the book in library
   - Click "Convert books"
   - Set output format: EPUB or MOBI
   - Click "OK"

3. **Find converted file:**
   - Right-click on book in Calibre
   - Select "Open containing folder"
   - Your EPUB/MOBI file is ready!

---

## 📚 Publishing to Amazon KDP

### Step 1: Create KDP Account

1. **Sign up:**
   - Go to https://kdp.amazon.com/
   - Click "Sign up"
   - Use existing Amazon account or create new
   - Complete author profile

2. **Tax information:**
   - Complete tax interview (required)
   - Provides forms for royalty payments
   - Takes 5-10 minutes

3. **Payment information:**
   - Add bank account for royalties
   - Amazon pays monthly if you earn $10+

### Step 2: Create Your Ebook

1. **Start new ebook:**
   - Go to KDP dashboard
   - Click "Create" → "Kindle eBook"

2. **Enter details:**
   - **Title:** Your book topic
   - **Author:** Your name (from workflow)
   - **Description:** Write a compelling book description (2-3 paragraphs)
   - **Keywords:** 7 keywords related to your book
   - **Categories:** Choose 2 relevant categories

3. **Upload content:**
   - **Manuscript:** Upload your `.kpf` or `.epub` file
   - **Book cover:** Upload your `my-ebook-cover.png`
   - **Preview:** Use online previewer to check formatting

4. **Set rights and pricing:**
   - **Rights:** "I own the copyright"
   - **Territories:** "Worldwide" or select specific countries
   - **Pricing:**
     - Minimum: $0.99
     - Recommended: $2.99 - $9.99
     - At $2.99+: Get 70% royalty (instead of 35%)

5. **Publish:**
   - Click "Publish your Kindle eBook"
   - Takes 24-72 hours for review
   - You'll get email when live!

### Step 3: Create Paperback (Optional)

1. **Create paperback:**
   - From KDP dashboard
   - Click "Create" → "Paperback"
   - Link to your existing ebook (optional)

2. **Paperback specifics:**
   - **Trim size:** 6" x 9" (standard for non-fiction)
   - **Interior:** Black & white
   - **Paper type:** White or cream
   - **Cover:** Use KDP Cover Creator or upload PDF

3. **Pricing:**
   - KDP shows minimum price (based on printing cost)
   - Typical: $9.99 - $19.99 for 100-150 pages
   - Consider: Print cost + desired profit

---

## 💰 Pricing Strategy

### Ebook Pricing Recommendations:

**New authors (no reviews yet):**
- **$0.99 - $2.99** - Build audience and get reviews
- Lower price = more sales = more reviews
- 35% royalty at $0.99-$2.98

**Established content (with reviews):**
- **$2.99 - $4.99** - Sweet spot for most genres
- 70% royalty (Amazon's highest)
- $2.99 × 70% = $2.09 per sale

**Premium positioning:**
- **$5.99 - $9.99** - For specialized/expert content
- Positions as higher-value
- Requires excellent description and reviews

### Royalty Calculation:

**At $0.99 (35% royalty):**
- Per sale: $0.35

**At $2.99 (70% royalty):**
- Per sale: $2.09

**At $4.99 (70% royalty):**
- Per sale: $3.49

**At $9.99 (70% royalty):**
- Per sale: $6.99

**Pro tip:** Start at $2.99 to maximize early royalties while building reviews.

---

## 🎯 Customization Guide

### Changing Book Length

**Shorter book (6,000-9,000 words):**
```javascript
numberOfChapters: 5
wordsPerChapter: 1500
```

**Standard book (12,000-18,000 words):**
```javascript
numberOfChapters: 8
wordsPerChapter: 1500
```

**Longer book (15,000-22,000 words):**
```javascript
numberOfChapters: 12
wordsPerChapter: 1500
```

### Popular Book Topics for KDP

**High-demand niches:**
1. **Self-Help & Personal Development**
   - "Daily Habits for Success"
   - "Overcoming Procrastination"
   - "Confidence Building Guide"

2. **Business & Money**
   - "Side Hustle Ideas for 2025"
   - "Passive Income Strategies"
   - "Small Business Marketing"

3. **Health & Fitness**
   - "30-Day Fitness Challenge"
   - "Meal Prep for Beginners"
   - "Stress Management Techniques"

4. **Technology & How-To**
   - "ChatGPT for Beginners"
   - "Social Media Marketing Guide"
   - "WordPress Website Creation"

5. **Hobbies & Crafts**
   - "Beginner's Guide to [Hobby]"
   - "DIY Home Projects"
   - "Gardening for Small Spaces"

### Improving Cover Quality

**For better covers:**

1. **Edit the cover prompt in the workflow:**
   - Find "Generate Book Cover (FREE)" node
   - Edit the `inputs` field
   - Add specific style keywords:
     - "minimalist design"
     - "vintage style"
     - "modern professional"
     - "bold typography"
     - "nature background"

2. **Example custom prompt:**
   ```
   Professional book cover design for '[BOOK TITLE]',
   [GENRE] genre, minimalist modern style, bold sans-serif
   typography, contrasting colors, clean layout,
   professional business aesthetic, eye-catching,
   marketable design, 6x9 inches, Amazon KDP ready
   ```

3. **Generate multiple covers:**
   - Run workflow multiple times
   - Each run creates different cover
   - Pick the best one

4. **Manual cover editing (optional):**
   - Use free tools: Canva, GIMP, Photoshop
   - Start with AI-generated cover as background
   - Add text overlays
   - Adjust colors and contrast

---

## 🔧 Troubleshooting

### "HuggingFace API Error"

**Problem:** API returns error or timeout

**Solutions:**
1. **Check your API token:**
   - Make sure it starts with `hf_`
   - No extra spaces or quotes
   - Token has "read" permissions

2. **Model might be loading:**
   - First request can take 20-30 seconds
   - Free tier models "cold start"
   - Wait and retry

3. **Rate limit reached:**
   - Free tier: ~100 requests/hour
   - Wait 30-60 minutes
   - Then retry workflow

4. **Try different model:**
   - Change in "Configure Settings" node
   - Alternative text models:
     - `google/flan-t5-large`
     - `facebook/opt-1.3b`
   - Alternative image models:
     - `CompVis/stable-diffusion-v1-4`
     - `runwayml/stable-diffusion-v1-5`

### "Chapter content is too short"

**Problem:** Chapters have fewer words than expected

**Solutions:**
1. **Adjust the prompt:**
   - In "Generate Chapter Content" node
   - Add: "Write at least [NUMBER] words"
   - Emphasize: "detailed", "comprehensive", "in-depth"

2. **Increase max_new_tokens:**
   - Default: 2000
   - Increase to: 2500 or 3000
   - More tokens = longer output

3. **Regenerate problematic chapters:**
   - Delete short chapters
   - Re-run workflow for those chapters only

### "Workflow takes too long"

**Problem:** 8 chapters take 5+ minutes

**Solution:** This is normal!
- Each chapter: ~20-30 seconds generation
- 15 second wait between chapters (rate limiting)
- Total for 8 chapters: 4-6 minutes
- This is expected behavior to respect free tier limits

**To speed up (risks rate limiting):**
- Reduce wait time from 15 to 10 seconds
- In "Wait (Respect Rate Limits)" node
- Warning: May hit rate limits

### "Cover image is blurry or low quality"

**Solutions:**
1. **Adjust image parameters:**
   - In "Generate Book Cover" node
   - Increase `num_inference_steps`: 30 → 50
   - Increase `guidance_scale`: 7.5 → 9.0

2. **Enhance prompt:**
   - Add: "highly detailed", "4K", "professional quality"
   - Add: "sharp focus", "high resolution"

3. **Generate multiple times:**
   - Each run creates different image
   - Pick the best quality

4. **Use external tools:**
   - Upscale with: waifu2x.io, bigjpg.com
   - Touch up with: Canva, Photoshop

### "JSON import fails"

**Problem:** n8n won't import the workflow

**Solutions:**
1. **Validate JSON:**
   ```bash
   python3 -m json.tool kdp-ebook-generator-workflow.json
   ```

2. **Check n8n version:**
   - Update n8n to latest version
   - Older versions may not support some features

3. **Re-download workflow file:**
   - File might be corrupted
   - Download fresh copy

---

## 📊 Expected Results

### What You'll Get:

**Ebook specifications:**
- Format: HTML (convertible to EPUB, MOBI, KPF)
- Length: 10,000-15,000 words (for 8 chapters × 1500 words)
- Chapters: Fully formatted with headings
- Structure: Title page, table of contents, chapters, about author
- Quality: AI-generated, requires light editing

**Cover specifications:**
- Format: PNG image
- Style: AI-generated professional design
- Customizable via prompt engineering
- Suitable for KDP upload

**Time investment:**
- Setup: 15 minutes (one-time)
- Per book generation: 4-6 minutes
- Editing/reviewing: 30-60 minutes per book
- Publishing to KDP: 20-30 minutes

**Total time per book: ~1-2 hours**

---

## 🎓 Best Practices

### 1. Content Quality

**Always review and edit:**
- AI content is a starting point
- Add personal examples and stories
- Fix any factual errors
- Ensure flow between chapters
- Add value with your expertise

**Improve AI output:**
- Be specific in book topic
- Provide detailed chapter descriptions
- Use clear, focused prompts
- Edit and enhance generated text

### 2. Cover Design

**Professional covers sell more:**
- Use AI cover as base
- Add your own text overlays
- Match genre conventions
- Look at top books in your category
- Test with friends/beta readers

### 3. KDP Optimization

**Maximize visibility:**
- **Keywords:** Research with Amazon search
- **Categories:** Pick competitive but achievable
- **Description:** Write compelling sales copy
- **Pricing:** Start at $2.99 for 70% royalty
- **Reviews:** Ask readers to leave honest reviews

### 4. Marketing

**Don't just publish and wait:**
- Share on social media
- Build email list
- Create author website/blog
- Join author communities
- Consider Amazon Ads (after reviews)
- Offer free promotions initially

---

## 🔐 Security & Privacy

### Protecting Your Content:

**HuggingFace API token:**
- Never commit to Git with token
- Use n8n credentials system (optional)
- Regenerate if compromised

**Book content:**
- All generation is private
- HuggingFace doesn't store outputs long-term
- Your content, your copyright

**Copyright:**
- AI-generated content is yours to use
- Edit and transform the content
- Add your own value and expertise
- You own the copyright to final work

---

## 💡 Pro Tips

### Maximize Your Success:

1. **Create a series:**
   - Generate related books
   - "Volume 1", "Volume 2", etc.
   - Cross-promote in each book

2. **Niche down:**
   - Specific topics sell better
   - "Productivity for Remote Workers" > "Productivity"
   - Target specific audience

3. **Quality over quantity:**
   - Edit AI content thoroughly
   - Add your expertise
   - Make it genuinely helpful

4. **Build your brand:**
   - Consistent author name
   - Professional author profile
   - Author website
   - Social media presence

5. **Get reviews:**
   - Give away free copies
   - Ask honest readers
   - Join review exchange groups
   - Never buy fake reviews

6. **Reinvest profits:**
   - Professional editing (after first sales)
   - Better cover design
   - Amazon Ads
   - Email marketing tools

---

## 📈 Scaling Your Production

### Generate Multiple Books:

**Workflow:**
1. Generate book 1
2. Save HTML and cover
3. Edit book topic in "Configure Settings"
4. Generate book 2
5. Repeat

**Batch production tips:**
- Generate 3-5 books per day
- Focus on same niche/genre
- Create series for cross-promotion
- Edit all books before publishing
- Publish on same day for momentum

**Topics to try:**
- Create topic list (50+ ideas)
- Research keywords on Amazon
- Check competition and demand
- Generate books for proven topics
- Track which topics sell best

---

## 🆘 Support & Resources

### Getting Help:

**n8n Community:**
- Forum: https://community.n8n.io/
- Discord: https://discord.gg/n8n
- Documentation: https://docs.n8n.io/

**HuggingFace:**
- Documentation: https://huggingface.co/docs
- Community: https://huggingface.co/join/discord
- Status: https://status.huggingface.co/

**Amazon KDP:**
- Help Center: https://kdp.amazon.com/en_US/help
- Community: https://kdp.amazon.com/en_US/community
- Phone support: Available in KDP dashboard

### Additional Learning:

**KDP Success:**
- r/selfpublish (Reddit)
- KDP Rocket (keyword research)
- Publisher Rocket (book marketing)
- Dave Chesson's blog (kindlepreneur.com)

**AI Writing:**
- Learn prompt engineering
- Study successful AI authors
- Join AI writing communities
- Experiment with different models

---

## ✅ Quick Start Checklist

- [ ] n8n installed and running
- [ ] HuggingFace account created
- [ ] API token generated and saved
- [ ] Workflow imported into n8n
- [ ] Book topic and settings configured
- [ ] Test run completed successfully
- [ ] Ebook HTML content saved
- [ ] Cover image downloaded
- [ ] Kindle Create or Calibre installed
- [ ] Ebook converted to KDP format
- [ ] Amazon KDP account created
- [ ] Tax and payment info completed
- [ ] Book details entered in KDP
- [ ] Manuscript and cover uploaded
- [ ] Pricing set ($2.99+ recommended)
- [ ] Published to KDP
- [ ] Marketing plan in place

---

## 🎉 Ready to Publish!

You now have everything you need to generate and publish ebooks to Amazon KDP using 100% free AI tools!

**Next steps:**
1. Import the workflow
2. Configure your first book
3. Generate your ebook
4. Review and edit the content
5. Publish to Amazon KDP
6. Start earning royalties!

**Good luck with your publishing journey!** 📚✨

---

## 📝 Changelog

**Version 1.0** (2025-01-15)
- Initial release
- HuggingFace Inference API integration
- Mistral-7B for text generation
- Stable Diffusion 2.1 for covers
- KDP-ready HTML output
- Complete documentation

---

**Questions? Issues? Improvements?**

Open an issue on GitHub or reach out to the community for help!

Happy publishing! 🚀📖
