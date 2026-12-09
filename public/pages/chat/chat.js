'use strict';

const $ = document;

const modelAnswer = $.getElementById('modelAnswer');

function cancelEditQuestion(event) {
    console.log(event.currentTarget);
    const questionWrapper = event.currentTarget.parentElement.parentElement.parentElement.parentElement;
    console.log(questionWrapper)
    const userQuestion = questionWrapper.querySelector('div textarea').value;
    questionWrapper.innerHTML = '';
    questionWrapper.insertAdjacentHTML('beforeend',
        `
               <div class="p-3 rounded-2xl leading-5 bg-[#F97316]/66 w-fit">
                        <p id="userQuestion">${userQuestion}</p>
                    </div>
                    <div class="flex items-center gap-x-1 mt-2 pr-1 md:invisible md:opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                        <button onclick="editQuestion(event)" class="w-7 h-7 flex-center rounded-lg transition-main hover:bg-[#121212] cursor-pointer">
                            <svg class="size-3">
                                <use href="#edit-pencil"></use>
                            </svg>
                        </button>
                        <button class="w-7 h-7 flex-center rounded-lg transition-main hover:bg-[#121212] cursor-pointer">
                            <svg class="size-4">
                                <use href="#square-2-stack"></use>
                            </svg>
                        </button>
                    </div>
        `
        )
}

async function confirmEditQuestion(event) {
    const questionWrapper = event.currentTarget.parentElement.parentElement.parentElement.parentElement;
    const editedQuestion = questionWrapper.querySelector('div textarea').value;
    questionWrapper.innerHTML = '';
    questionWrapper.insertAdjacentHTML('beforeend',
        `
               <div class="p-3 rounded-2xl leading-5 bg-[#F97316]/66 w-fit">
                        <p id="userQuestion">${editedQuestion}</p>
                    </div>
                    <div class="flex items-center gap-x-1 mt-2 pr-1 md:invisible md:opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                        <button onclick="editQuestion(event)" class="w-7 h-7 flex-center rounded-lg transition-main hover:bg-[#121212] cursor-pointer">
                            <svg class="size-3">
                                <use href="#edit-pencil"></use>
                            </svg>
                        </button>
                        <button class="w-7 h-7 flex-center rounded-lg transition-main hover:bg-[#121212] cursor-pointer">
                            <svg class="size-4">
                                <use href="#square-2-stack"></use>
                            </svg>
                        </button>
                    </div>
        `
    )
}

async function editQuestion(event) {
    const questionWrapper = event.currentTarget.parentElement.parentElement;
    const userQuestion = questionWrapper.querySelector('p').textContent;
    questionWrapper.innerHTML = '';
    questionWrapper.insertAdjacentHTML('beforeend',
        `
              <div x-data="{
                                message: '${userQuestion}',
                                maxHeight: 120,
    
                                resize() {
                                    const textarea = this.$refs.input;
    
                                    textarea.style.height = 'auto';
                                    textarea.style.height = Math.min(textarea.scrollHeight, this.maxHeight) + 'px';
                                }
                            }"
                            class="w-full bg-white/8 px-5 py-3 rounded-3xl">
                        <textarea
                                 @input="resize()" x-model="message" x-ref="input" rows="1" autofocus class="resize-none overflow-y-auto max-h-30 outline-none w-full leading-6"></textarea>
                        <div class="mt-2 flex justify-end">
                            <div class="flex items-center gap-x-3">
                                <button onclick="cancelEditQuestion(event)" class="px-6 py-2 border border-white/26 text-white rounded-full text-center font-DanaMedium cursor-pointer transition-main hover:bg-[#303030]">لغو</button>
                                <button onclick="confirmEditQuestion(event)" @keydown.enter="window.confirmEditQuestion($event)" :disabled="!message" class="px-5 py-2 bg-white text-[#0d0d0d] rounded-full text-center font-DanaMedium cursor-pointer transition-main disabled:opacity-50">
                                    تایید
                                </button>
                            </div>
                        </div>
                    </div>
            
        `
    );


    const textarea = questionWrapper.querySelector('textarea');

    textarea.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();

            const confirmButton = questionWrapper.querySelector('button[onclick="confirmEditQuestion(event)"]');

            confirmButton.click();
        }
    });
}