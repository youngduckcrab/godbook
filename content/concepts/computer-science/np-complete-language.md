---
title: NP 완전 언어
title_en: NP-Complete Languages
aliases: [NP 완전, NP 어려움, coNP 완전, EXP 완전, 완전한 언어, NP-hard, NP-complete, coNP-complete, hardness, completeness]
kind: definition
field: computer-science
msc: ["68Q15", "68Q17"]
level: undergrad
summary: 어떤 모임의 모든 언어가 한 언어로 다항 시간에 환원되면 그 언어를 그 모임에 대해 어렵다고 하고, 스스로도 그 모임에 속하면 완전하다고 한다. NP 완전 언어 하나가 P 에 속하는 것은 P 와 NP 가 같다는 것과 같은 말이다. 완전한 언어를 하나 알면 환원 하나로 다른 언어의 완전성을 증명할 수 있고, 여집합은 coNP 완전이 된다.
requires: [polynomial-time-reduction, class-np, exponential-time, polynomial-time-function, closure-of-polynomial-time-functions, time-and-space-of-a-turing-machine, formal-language]
sources:
  - ref: afp-cook-levin
    loc: "NP.thy:120 (NP_hard), 123 (NP_complete), 620 (ex_reducible_imp_NP_hard), 637 (NP_complete_reducible), 692 (P_eq_NP), 697 (NP_complete_imp)"
    checked: original
    note: "정의와 (2)의 (i), (3)의 (ii)에 해당한다. 출처는 NP 에 대해서만 정의하고, 이 항목은 언어의 모임에 대해 정의한다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Reduction/ManyOne.lean:120 (HardUnder), 126 (CompleteUnder), 140 (HardUnder.trans), 161 (HardUnder.compl), 168 (CompleteUnder.compl); Complexity/Computability/Complexity/Reduction.lean:188 (NPHard), 191 (NPComplete), 279 (NPHard.trans), 297 (NPComplete.compl), 319 (NPComplete.P_eq_NP_of_mem_P), 326 (NPComplete.mem_P_iff), 331 (NPComplete.mem_P_iff_mem_P)"
    checked: original
    note: "문제의 모임과 환원의 종류를 매개변수로 두고 어려움과 완전을 정의한다. 모든 부호화에서 환원되기를 요구하는 것이 이 항목에서 모든 알파벳을 요구하는 것에 해당한다. (2)의 (i)과 (4)의 진술도 일반적인 모임에 대한 것이다. Reduction.lean 은 이것을 NP 에 쓴 것이며, 319 행과 326 행이 (3)의 (ii)에 해당한다. 331 행은 NP 완전 문제 둘 가운데 하나가 P 에 속하는 것과 다른 하나가 P 에 속하는 것이 같다는 정리이다."
  - ref: barak-introduction-tcs
    loc: "lec_13_Cook_Levin.md:257 (#NPC-def), 269 (#npcomplete), 286 (그림 #PNPscenariosfig 의 설명)"
    checked: original
    note: "그림의 설명에 P = NP 이면 값이 늘 0 이거나 늘 1 인 함수를 뺀 P 의 함수가 모두 NP 완전이라는 말이 있다. (5)의 (iii)이 이에 해당한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:26383 (NP-hard, NP-complete), 26414 (The keystone collapse), 26426 (Two equivalent forms), 26447 (Reduction propagates completeness), 26555 (Why direction is not optional); Polynomial-Time Reducibility, 26047, 26052, 26062 (같은 정의와 두 정리)"
    checked: original
    note: "정의와 (2)의 (i), (3)의 (ii)에 해당한다. 26555 행은 NP 의 문제에서 NP 어려운 문제로 가는 환원은 늘 있으므로 어려움을 보이지 못한다는 예로, 거꾸로 만든 환원의 반례와 같은 발상이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:1013 (schwierig), 1020 (vollständig), 1029 (Abschluss unter Komplement)"
    checked: original
    note: "로그 공간 환원으로 정의한다. 여집합에 닫혀 있는 모임에서 완전한 언어의 여집합도 완전하다는 것이 (4)의 한 경우이다."
  - ref: coq-library-complexity
    loc: "theories/Complexity/NP.v:250 (NPhard), 254 (red_NPhard), 274 (NPcomplete)"
    checked: original
    note: "NP 의 모든 문제가 환원되는 것을 NP 어려움으로, 거기에 NP 에 속하는 것을 더해 NP 완전으로 정의하는 것이 같고, (2)의 (i)은 red_NPhard 에 해당한다. 출처는 NP 에 대해서만 정의하고, 이 항목은 언어의 모임에 대해 정의한다. 출처의 시간은 람다 계산 L 에서 재고, 문제는 부호화할 수 있는 대상의 술어이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\le_{\mathrm{p}}$, 다항 시간에 환원된다는 것, 아래로 닫힌 모임은 [[polynomial-time-reduction|다항 시간 환원]]의 것이고, 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 언어는 [[formal-language|언어와 언어의 연산]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], $\mathsf{EXP}$는 [[exponential-time|지수 시간과 NP]]의 것이다. $A$, $B$, $B'$, $E$는 입력 알파벳이고 $\mathcal{C}$, $\mathcal{C}'$, $\mathcal{D}$는 언어의 모임이다.

**어려움과 완전.** $K \subseteq B^*$라 하자. $\mathcal{C}$에 속하는 모든 언어 $L$과 $L \subseteq A^*$인 모든 입력 알파벳 $A$에 대하여 $A$ 위의 언어 $L$이 $B$ 위의 언어 $K$로 다항 시간에 환원되면, $B$ 위의 언어 $K$가 **$\mathcal{C}$ 어려움**($\mathcal{C}$-hard)이라 한다. $K$가 $\mathcal{C}$ 어려움이고 $K \in \mathcal{C}$이면 **$\mathcal{C}$ 완전**($\mathcal{C}$-complete)이라 한다. $\mathcal{C} = \mathsf{NP}$이면 **NP 어려움**(NP-hard), **NP 완전**(NP-complete)이라 하고, $\mathsf{coNP}$, $\mathsf{EXP}$ 같은 다른 모임에서도 이렇게 부른다.

다음이 성립한다. $K \subseteq B^*$이다.

1. (확인할 것 줄이기) $K \ne B^*$라 하자.
   - (i) $\mathcal{C}$에 속하는 언어 $L$마다 $L \subseteq A^*$이고 $A$ 위의 언어 $L$이 $K$로 다항 시간에 환원되는 $A$가 하나라도 있으면, $K$는 $\mathcal{C}$ 어려움이다.
   - (ii) $\mathcal{C}$가 아래로 닫혀 있고, $L \subseteq \{0, 1\}^*$이고 $L \in \mathcal{C}$인 모든 $L$이 $\{0, 1\}$ 위의 언어로서 $K$로 다항 시간에 환원되면, $K$는 $\mathcal{C}$ 어려움이다.
   - (iii) $B$ 위의 언어 $K$가 $\mathcal{C}$ 어려움이고 $K \subseteq B'^*$, $K \ne B'^*$이면 $B'$ 위의 언어 $K$도 $\mathcal{C}$ 어려움이다.
2. (옮기기)
   - (i) $K$가 $\mathcal{C}$ 어려움이고 $J \subseteq E^*$, $K \le_{\mathrm{p}} J$이면 $J$도 $\mathcal{C}$ 어려움이다. 여기에 $J \in \mathcal{C}$이면 $J$는 $\mathcal{C}$ 완전이다.
   - (ii) $\mathcal{C} \subseteq \mathcal{C}'$이고 $K$가 $\mathcal{C}'$ 어려움이면 $K$는 $\mathcal{C}$ 어려움이다.
   - (iii) $K$와 $J \subseteq E^*$가 모두 $\mathcal{C}$ 완전이면 $K$와 $J$는 서로 환원된다.
3. (한 언어가 모임 전체를 정한다) $\mathcal{D}$가 아래로 닫혀 있다고 하자.
   - (i) $K$가 $\mathcal{C}$ 어려움이고 $K \in \mathcal{D}$이면 $\mathcal{C} \subseteq \mathcal{D}$이다. 따라서 $K$가 $\mathcal{C}$ 완전이면, $K \in \mathcal{D}$인 것은 정확히 $\mathcal{C} \subseteq \mathcal{D}$일 때이다.
   - (ii) $K$가 NP 어려움이고 $K \in \mathsf{P}$이면 $\mathsf{P} = \mathsf{NP}$이다. $K$가 NP 완전이면, $K \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
   - (iii) $K$가 NP 완전이면, $K \in \mathsf{coNP}$인 것은 정확히 $\mathsf{NP} = \mathsf{coNP}$일 때이다.
4. (여집합) 모든 입력 알파벳 $A$와 $L \subseteq A^*$에서 "$L \in \mathcal{C}$인 것은 정확히 $A^* - L \in \mathcal{C}'$일 때이다"가 성립한다고 하자. 그러면 $K$가 $\mathcal{C}$ 어려움인 것은 정확히 $B^* - K$가 $\mathcal{C}'$ 어려움일 때이고, $\mathcal{C}$ 완전인 것은 정확히 $B^* - K$가 $\mathcal{C}'$ 완전일 때이다. 특히 $K$가 NP 완전인 것은 정확히 $B^* - K$가 coNP 완전일 때이고, $K$가 EXP 완전인 것은 정확히 $B^* - K$가 EXP 완전일 때이다.
5. (공집합과 전체, $\mathsf{P}$의 언어)
   - (i) $\mathcal{C} \ne \emptyset$이면 $B$ 위의 언어 $B^*$는 $\mathcal{C}$ 어려움이 아니다. $B$ 위의 언어 $\emptyset$이 $\mathcal{C}$ 어려움인 것은 정확히 $\mathcal{C} \subseteq \{\emptyset\}$일 때이다.
   - (ii) 따라서 $\mathcal{C}$가 $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$ 가운데 하나이면 $\emptyset$과 $B^*$는 $\mathcal{C}$ 어려움이 아니고, $\mathcal{C}$ 완전도 아니다.
   - (iii) $K \in \mathsf{P}$이고 $K \ne \emptyset$, $K \ne B^*$이면 $K$는 P 완전이다. 이런 $K$가 NP 완전인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
6. ($0$과 $1$로 옮기기) $\mathcal{C}$가 아래로 닫혀 있고 $\mathcal{C} \ne \emptyset$이며 $K$가 $\mathcal{C}$ 완전이라 하자. $\varphi : B^* \to \{0, 1\}^*$가 다항 시간 환원의 (6)의 준동형이면 $\varphi(K) \subseteq \{0, 1\}^*$도 $\mathcal{C}$ 완전이다.
:::

:::english
$\le_{\mathrm{p}}$, being polynomial-time reducible and classes closed under polynomial-time reductions are as in "polynomial-time reduction"; input alphabets as in "time and space of a Turing machine", languages as in "languages and operations on languages", $\mathsf{P}$ as in "polynomial-time function", $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and the class NP", and $\mathsf{EXP}$ as in "exponential time and NP". $A$, $B$, $B'$, $E$ are input alphabets and $\mathcal{C}$, $\mathcal{C}'$, $\mathcal{D}$ are classes of languages.

**Hardness and completeness.** Let $K \subseteq B^*$. If for every language $L$ in $\mathcal{C}$ and every input alphabet $A$ with $L \subseteq A^*$ the language $L$ over $A$ is polynomial-time reducible to the language $K$ over $B$, then the language $K$ over $B$ is called **$\mathcal{C}$-hard**. If $K$ is $\mathcal{C}$-hard and $K \in \mathcal{C}$, it is called **$\mathcal{C}$-complete**. For $\mathcal{C} = \mathsf{NP}$ we say **NP-hard** and **NP-complete**, and similarly for other classes such as $\mathsf{coNP}$ and $\mathsf{EXP}$.

The following hold, where $K \subseteq B^*$.

1. (Reducing what has to be checked) Let $K \ne B^*$.
   - (i) If for every language $L$ in $\mathcal{C}$ there is at least one $A$ with $L \subseteq A^*$ such that the language $L$ over $A$ is polynomial-time reducible to $K$, then $K$ is $\mathcal{C}$-hard.
   - (ii) If $\mathcal{C}$ is closed under polynomial-time reductions and every $L \subseteq \{0, 1\}^*$ with $L \in \mathcal{C}$ is, as a language over $\{0, 1\}$, polynomial-time reducible to $K$, then $K$ is $\mathcal{C}$-hard.
   - (iii) If the language $K$ over $B$ is $\mathcal{C}$-hard and $K \subseteq B'^*$, $K \ne B'^*$, then the language $K$ over $B'$ is also $\mathcal{C}$-hard.
2. (Transfer)
   - (i) If $K$ is $\mathcal{C}$-hard and $J \subseteq E^*$, $K \le_{\mathrm{p}} J$, then $J$ is also $\mathcal{C}$-hard. If in addition $J \in \mathcal{C}$, then $J$ is $\mathcal{C}$-complete.
   - (ii) If $\mathcal{C} \subseteq \mathcal{C}'$ and $K$ is $\mathcal{C}'$-hard, then $K$ is $\mathcal{C}$-hard.
   - (iii) If $K$ and $J \subseteq E^*$ are both $\mathcal{C}$-complete, then $K$ and $J$ are reducible to each other.
3. (One language decides for the whole class) Let $\mathcal{D}$ be closed under polynomial-time reductions.
   - (i) If $K$ is $\mathcal{C}$-hard and $K \in \mathcal{D}$, then $\mathcal{C} \subseteq \mathcal{D}$. Hence if $K$ is $\mathcal{C}$-complete, then $K \in \mathcal{D}$ if and only if $\mathcal{C} \subseteq \mathcal{D}$.
   - (ii) If $K$ is NP-hard and $K \in \mathsf{P}$, then $\mathsf{P} = \mathsf{NP}$. If $K$ is NP-complete, then $K \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
   - (iii) If $K$ is NP-complete, then $K \in \mathsf{coNP}$ if and only if $\mathsf{NP} = \mathsf{coNP}$.
4. (Complements) Suppose that for all input alphabets $A$ and all $L \subseteq A^*$, "$L \in \mathcal{C}$ if and only if $A^* - L \in \mathcal{C}'$". Then $K$ is $\mathcal{C}$-hard if and only if $B^* - K$ is $\mathcal{C}'$-hard, and $K$ is $\mathcal{C}$-complete if and only if $B^* - K$ is $\mathcal{C}'$-complete. In particular $K$ is NP-complete if and only if $B^* - K$ is coNP-complete, and $K$ is EXP-complete if and only if $B^* - K$ is EXP-complete.
5. (The empty and the full language, languages in $\mathsf{P}$)
   - (i) If $\mathcal{C} \ne \emptyset$, the language $B^*$ over $B$ is not $\mathcal{C}$-hard. The language $\emptyset$ over $B$ is $\mathcal{C}$-hard if and only if $\mathcal{C} \subseteq \{\emptyset\}$.
   - (ii) Hence if $\mathcal{C}$ is one of $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$, then $\emptyset$ and $B^*$ are not $\mathcal{C}$-hard, and not $\mathcal{C}$-complete.
   - (iii) If $K \in \mathsf{P}$ and $K \ne \emptyset$, $K \ne B^*$, then $K$ is P-complete. Such a $K$ is NP-complete if and only if $\mathsf{P} = \mathsf{NP}$.
6. (Passing to $0$ and $1$) Let $\mathcal{C}$ be closed under polynomial-time reductions, $\mathcal{C} \ne \emptyset$, and let $K$ be $\mathcal{C}$-complete. If $\varphi : B^* \to \{0, 1\}^*$ is a homomorphism as in (6) of "polynomial-time reduction", then $\varphi(K) \subseteq \{0, 1\}^*$ is also $\mathcal{C}$-complete.
:::

## 직관

어느 마을의 모든 편지가 우체국 한 곳을 거쳐 간다고 합시다. 그 우체국이 빨라지면 마을의 모든 편지가 빨라집니다. NP 완전 언어 $K$는 $\mathsf{NP}$라는 마을의 우체국입니다. $\mathsf{NP}$의 어느 물음이든 다항 시간에 $K$에 대한 물음으로 바꿀 수 있으므로, $K$에 다항 시간에 답하는 방법이 하나 나오면 $\mathsf{NP}$ 전체에 답하는 방법이 나옵니다.

"어려움"이라는 말은 절대적인 뜻이 아닙니다. $K$가 $\mathcal{C}$ 어려움이라는 것은 "$\mathcal{C}$의 어느 언어보다도 쉽지 않다"는 비교이고, $K$에 답하는 데 시간이 많이 든다는 증명이 아닙니다. (3)의 (ii)도 "$K \notin \mathsf{P}$"라고 말하지 않습니다. $K$가 $\mathsf{P}$에 속하는지와 $\mathsf{P} = \mathsf{NP}$인지가 같은 물음이라고만 말합니다. 그 물음의 답은 알려지지 않았습니다.

완전이라는 말에는 두 방향이 있습니다. 어려움은 $K$가 $\mathcal{C}$의 언어들보다 아래에 있지 않다는 것이고, $K \in \mathcal{C}$는 $K$가 $\mathcal{C}$의 바깥으로 나가지 않는다는 것입니다. 그래서 완전한 언어가 여럿이면 서로 환원되고((2)의 (iii)), 다항 시간의 눈으로 보면 모두 같은 어려움입니다.

정의대로 어려움을 증명하려면 모임의 언어를 모두 상대해야 합니다. 그 일은 한 번이면 됩니다. 완전한 언어 $K$를 하나 얻은 다음에는, 새 언어 $J$로 가는 환원 $K \le_{\mathrm{p}} J$ 하나만 만들면 (2)의 (i)이 나머지를 맡습니다. 방향에 주의해야 합니다. **이미 어렵다고 아는 언어에서** 새 언어로 환원합니다.

(5)는 끝에 놓인 경우를 정리합니다. 공집합에는 "예"인 단어가 없고 전체 언어에는 "아니오"인 단어가 없어서, $\mathsf{P}$와 $\mathsf{NP}$가 같든 다르든 완전한 언어가 될 수 없습니다. 이 둘을 뺀 $\mathsf{P}$의 언어는 $\mathsf{P} = \mathsf{NP}$라면 모두 NP 완전이고, $\mathsf{P} \ne \mathsf{NP}$라면 하나도 NP 완전이 아닙니다. (iii)의 P 완전은 다항 시간 환원으로 정의한 것입니다. P 완전을 로그 공간만 쓰는 환원으로 정의하는 책도 있는데, 그 뜻의 P 완전은 이보다 까다로운 조건이고 이 강의에서 다루지 않습니다.

## 성질의 증명

:::proof
[[polynomial-time-reduction|다항 시간 환원]]의 번호는 "PR", [[class-np|증명서와 NP]]의 번호는 "NP", [[exponential-time|지수 시간과 NP]]의 번호는 "EX"를 붙여 인용한다. PR (4)에 의해 $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$는 아래로 닫혀 있다. 알파벳 $A$의 어느 원소와도 다르고 $0$ 이상인 정수 $c$를 하나 정해 $A \cup \{c\}$를 만드는 것을 "$A$에 새 글자를 더한다"고 하자. $A \cup \{c\}$는 입력 알파벳이고, $L \subseteq A^*$이면 단어 $c$가 $L$에 속하지 않으므로 $L \ne (A \cup \{c\})^*$이다.

**(1)** (i) $L \in \mathcal{C}$이고 $L \subseteq A'^*$라 하자. 가정의 $A$에서 $L \le_{\mathrm{p}} K$이고 $K \ne B^*$이므로, PR (1)에 의해 $A'$ 위의 언어 $L$도 $B$ 위의 언어 $K$로 환원된다.

(ii) $L \in \mathcal{C}$이고 $L \subseteq A^*$라 하자. $A$에 새 글자를 더한 알파벳을 $A_1$이라 하고, PR (6)의 (i)에서 $A_1$에 대한 $\varphi$를 잡는다. $L \ne A_1^*$이므로 PR (6)의 (ii)와 (iii)에 의해 $A_1$ 위의 언어 $L$과 $\varphi(L) \subseteq \{0, 1\}^*$는 서로 환원된다. $\mathcal{C}$가 아래로 닫혀 있으므로 $\varphi(L) \in \mathcal{C}$이고, 가정에 의해 $\varphi(L) \le_{\mathrm{p}} K$이다. PR (2)에 의해 $A_1$ 위의 언어 $L$이 $K$로 환원된다. (i)에 의해 $K$는 $\mathcal{C}$ 어려움이다.

(iii) $L \in \mathcal{C}$이고 $L \subseteq A^*$이면 $L \le_{\mathrm{p}} K$이고, $K \ne B'^*$이므로 PR (1)에 의해 $L$은 $B'$ 위의 언어 $K$로도 환원된다.

**(2)** (i) $L \in \mathcal{C}$이고 $L \subseteq A^*$이면 $L \le_{\mathrm{p}} K$이고 $K \le_{\mathrm{p}} J$이므로 PR (2)에 의해 $L \le_{\mathrm{p}} J$이다. (ii) $\mathcal{C}$의 언어는 모두 $\mathcal{C}'$의 언어이다. (iii) $K \in \mathcal{C}$이고 $J$가 $\mathcal{C}$ 어려움이므로 $K \le_{\mathrm{p}} J$이고, 둘을 맞바꾸면 $J \le_{\mathrm{p}} K$이다.

**(3)** (i) $L \in \mathcal{C}$이면 $L \subseteq A^*$인 $A$에서 $L \le_{\mathrm{p}} K$이고 $K \in \mathcal{D}$이므로 $L \in \mathcal{D}$이다. $K$가 $\mathcal{C}$ 완전이고 $\mathcal{C} \subseteq \mathcal{D}$이면 $K \in \mathcal{C} \subseteq \mathcal{D}$이다.

(ii) $\mathcal{D} = \mathsf{P}$로 둔다. NP (4)에 의해 $\mathsf{P} \subseteq \mathsf{NP}$이므로 $\mathsf{NP} \subseteq \mathsf{P}$인 것은 $\mathsf{P} = \mathsf{NP}$인 것과 같다.

(iii) $\mathcal{D} = \mathsf{coNP}$로 둔다. NP (6)의 (iv)에 의해 $\mathsf{NP} \subseteq \mathsf{coNP}$인 것은 $\mathsf{NP} = \mathsf{coNP}$인 것과 같다.

**(4)** 가정을 $A^* - L$에 쓰면, $A^* - (A^* - L) = L$이므로 "$A^* - L \in \mathcal{C}$인 것은 정확히 $L \in \mathcal{C}'$일 때이다"도 성립한다. 곧 가정은 $\mathcal{C}$와 $\mathcal{C}'$을 맞바꾸어도 성립한다. 그러므로 한 방향만 보이면 된다. $K$가 $\mathcal{C}$ 어려움이라 하고 $L \in \mathcal{C}'$, $L \subseteq A^*$라 하자. $A^* - L \in \mathcal{C}$이므로 $A^* - L \le_{\mathrm{p}} K$이고, PR (3)에 의해 $L \le_{\mathrm{p}} B^* - K$이다. 따라서 $B^* - K$는 $\mathcal{C}'$ 어려움이다. 가정에 의해 $K \in \mathcal{C}$인 것은 정확히 $B^* - K \in \mathcal{C}'$일 때이므로 완전에 대해서도 성립한다.

$\mathcal{C} = \mathsf{NP}$, $\mathcal{C}' = \mathsf{coNP}$는 가정을 만족한다. $L \in \mathsf{NP}$이면 $A^* - L$의 여집합이 $L$이므로 정의에 의해 $A^* - L \in \mathsf{coNP}$이고, 거꾸로 $A^* - L \in \mathsf{coNP}$이면 NP (6)의 (i)에 의해 $L \in \mathsf{NP}$이다. $\mathcal{C} = \mathcal{C}' = \mathsf{EXP}$는 EX (2)의 (ii)에 의해 가정을 만족한다.

**(5)** (i) $L \in \mathcal{C}$이고 $L \subseteq A^*$라 하자. $A$에 새 글자를 더한 $A_1$에서 $L \ne A_1^*$이므로, PR (5)의 (i)에 의해 $A_1$ 위의 언어 $L$은 $B^*$로 환원되지 않는다. 또 같은 번호에 의해 $L \le_{\mathrm{p}} \emptyset$인 것은 정확히 $L = \emptyset$일 때이므로, $\emptyset$이 $\mathcal{C}$ 어려움인 것은 정확히 $\mathcal{C}$의 모든 언어가 $\emptyset$일 때이다.

(ii) $\{1\}^*$은 공집합이 아니고, [[polynomial-time-function|다항 시간 함수]]의 (6)의 (iv)에 의해 $\mathsf{P}$에 속한다. NP (4), NP (6)의 (iii), EX (2)의 (iii)에 의해 $\mathsf{P}$는 네 모임에 모두 포함된다. 따라서 네 모임은 $\{\emptyset\}$에 포함되지 않고 공집합도 아니므로 (i)을 쓴다.

(iii) $L \in \mathsf{P}$이면 $L \subseteq A^*$인 모든 $A$에서 PR (5)의 (ii)에 의해 $L \le_{\mathrm{p}} K$이므로 $K$는 P 완전이다. $\mathsf{P} = \mathsf{NP}$이면 $K$는 NP 완전이다. $K$가 NP 완전이면 $K \in \mathsf{P}$이므로 (3)의 (ii)에 의해 $\mathsf{P} = \mathsf{NP}$이다.

**(6)** (5)의 (i)에 의해 $K \ne B^*$이다. PR (6)의 (ii)와 (iii)에 의해 $K$와 $\varphi(K)$는 서로 환원된다. $\mathcal{C}$가 아래로 닫혀 있으므로 $\varphi(K) \in \mathcal{C}$이고, (2)의 (i)에 의해 $\varphi(K)$는 $\mathcal{C}$ 완전이다.
:::

## 예시와 반례

:::example[P 완전인 언어 하나]
$\{0, 1\}$ 위의 언어 $K = \{1\}$은 단어 하나로 된 언어입니다. [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (5)에 의해 $\mathsf{P}$에 속하고, 공집합도 전체도 아니므로 (5)의 (iii)에 의해 P 완전입니다. 다항 시간 환원으로 견주면 $\mathsf{P}$의 언어들은 거의 구별되지 않습니다. $K$가 NP 완전인지는 알려지지 않았습니다. 그것은 $\mathsf{P} = \mathsf{NP}$인지와 같은 물음입니다.
:::

:::example[완전성을 옮기는 순서]
$K$가 NP 완전이라는 것을 안다고 하고, 새 언어 $J$가 NP 완전이라는 것을 증명하고 싶다고 합시다. 할 일은 둘입니다.

| 할 일 | 보이는 것 |
|---|---|
| $J \in \mathsf{NP}$ | 증명서와 그것을 확인하는 관계 |
| $K \le_{\mathrm{p}} J$ | 환원 하나 |

$\mathsf{NP}$의 다른 언어는 다시 볼 필요가 없습니다. 둘째만 보였으면 $J$는 NP 어려움입니다.
:::

:::counterexample[한 언어에서 온 환원만으로는]
$\mathsf{NP}$의 언어 하나가 $K$로 환원된다고 해서 $K$가 NP 어려움인 것은 아닙니다. $\{0, 1\}$ 위의 언어 $L = \{0, 1\}^*$은 $\mathsf{NP}$에 속하고 $K = \{0, 1\}^*$로 환원됩니다. 그러나 (5)의 (ii)에 의해 $K$는 NP 어려움이 아닙니다. (2)의 (i)을 쓰려면 출발하는 언어가 NP 어려움이어야 합니다.
:::

:::counterexample[거꾸로 만든 환원]
$K$가 NP 완전이고 $J \le_{\mathrm{p}} K$라는 것을 보였다고 합시다. 여기에서 나오는 것은 $J \in \mathsf{NP}$입니다. $J$가 NP 어려움이라는 결론은 나오지 않습니다. $J = \emptyset$도 [[polynomial-time-reduction|다항 시간 환원]]의 (5)의 (iii)에 의해 $K$로 환원되지만($K$는 전체 언어가 아닙니다), NP 어려움이 아닙니다.
:::

## 확인 질문

:::check[NP 완전 언어 가운데 하나만 P 에 속하고 다른 하나는 P 에 속하지 않을 수 있을까요?]
없습니다. (3)의 (ii)에 의해 하나가 $\mathsf{P}$에 속하면 $\mathsf{P} = \mathsf{NP}$이고, 다른 하나도 $\mathsf{NP}$에 속하므로 $\mathsf{P}$에 속합니다. (2)의 (iii)으로 보아도 됩니다. 둘은 서로 환원되고 $\mathsf{P}$는 아래로 닫혀 있습니다.
:::

:::check[coNP 완전 언어 K 가 NP 에 속한다면 무엇을 알 수 있을까요?]
$\mathsf{NP} = \mathsf{coNP}$입니다. (3)의 (i)을 $\mathcal{C} = \mathsf{coNP}$, $\mathcal{D} = \mathsf{NP}$로 쓰면 $\mathsf{coNP} \subseteq \mathsf{NP}$이고, [[class-np|증명서와 NP]]의 (6)의 (iv)에 의해 두 모임이 같습니다. 이런 일이 있는지는 알려지지 않았습니다.
:::
