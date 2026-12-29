---
title: 로그 공간 환원
title_en: Logarithmic-Space Reduction
aliases: [로그 공간 함수, 로그 공간에서 계산되는 함수, 로그 공간 다대일 환원, log-space computable function, log-space reduction, logspace many-one reduction, implicitly logspace computable]
kind: definition
field: computer-science
msc: ["68Q15", "68Q17"]
level: undergrad
summary: 결과의 글자를 자리마다 따로 답하는 머리 프로그램이 있는 함수를 로그 공간 함수라 하고, 그런 함수로 하는 환원을 로그 공간 환원이라 한다. 로그 공간 함수는 합성할 수 있고 모두 다항 시간 함수이며, L 과 NL 은 로그 공간 환원에 대하여 아래로 닫혀 있다.
requires: [multihead-programs, space-complexity-classes, iteration-in-bounded-space, time-and-space-of-a-turing-machine, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-reduction, formal-language, prime-power-divisors, turing-machine]
sources:
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:819–896 (Logspace-Transducer, in Logspace berechenbar, Logspace-Reduktion, 추이성)"
    checked: original
    note: "출처는 쓰기만 하는 출력 테이프가 따로 있는 기계로 로그 공간 함수를 정의한다. 이 항목은 자리를 주면 글자를 답하는 머리 프로그램으로 정의한다. 합성의 증명에서 앞 함수의 글자를 필요할 때마다 다시 계산하는 발상은 같다. 확인 질문 '합성에서 가운데 단어를 작업 테이프에 적어 두면 왜 안 될까요?'는 출처가 합성의 증명 앞에 둔 Bem(863–868)과 같은 내용이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:30426–30432 (변환기의 정의), 30771–30847 (로그 공간 변환기와 환원, L 과 NL 의 닫힘, 합성), 30849–30855 (가운데 단어를 적을 때의 주의), 30901–30903 (다항 시간 환원이 된다는 것), 31283–31286 (연습문제)"
    checked: original
    note: "출처의 정의도 출력 테이프가 있는 기계이다. 닫힘과 합성의 증명은 글자를 다시 계산하는 같은 방법이다. 확인 질문 '합성에서 가운데 단어를 작업 테이프에 적어 두면 왜 안 될까요?'는 출처의 주의와 연습문제와 같은 물음이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/LogSpace.lean:176 (LogSpaceReducible), 191 (LogSpaceReducible.trans), 196 (LogSpaceReducible.mem_L); Complexity/Computability/Machines/Turing/MultiTape/Complexity/LogSpace.lean:240 (ComputableInLogSpace.computableInPolyTime), 271 (ComputableInLogSpace.comp)"
    checked: original
    note: "환원의 추이성, L 의 닫힘, 다항 시간 함수라는 것, 합성의 형식적 증명. 기계 모형은 이 항목과 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자리, 글자 $x[p]$, 머리 프로그램, 비결정적 머리 프로그램, 출구, 묶음 $V$와 그 값 $\overline{V}$는 [[multihead-programs|머리 프로그램]]의 것이고, $\mathsf{L}$, $\mathsf{NL}$, $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]]의 것이다. 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 글자 $\square$와 ${\blacktriangleright}$는 [[turing-machine|튜링 기계]], $\mathsf{FP}$는 [[polynomial-time-function|다항 시간 함수]], $\le_{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]], 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $A$, $B$, $E$는 입력 알파벳이고 $\hat{B} = B \cup \{\square, {\blacktriangleright}\}$이다. 단어 $y$의 글자 $y[p]$는 자리 $p \le |y| + 1$에서만 정해져 있다. $p > |y| + 1$인 수 $p$에서는 $y[p] = \square$로 정한다. 그러면 $y[p] = \square$인 것은 정확히 $p > |y|$일 때이다.

**로그 공간 함수.** 함수 $f : A^* \to B^*$가 **로그 공간 함수**(log-space computable function)라는 것은, 수 $C$, $d$, $r$($r \ge 1$)와, 출구의 집합이 $\hat{B}$이고 길이가 $r$인 묶음 $V$를 정해 둔 $A$ 위의 결정적인 머리 프로그램 $\mathcal{F}$가 있어 다음이 성립한다는 것이다.
- (가) 모든 수 $n$에서 $C n^d + C + 1 < (n + 2)^r$이다.
- (나) 모든 $x \in A^*$에서 $|f(x)| \le C |x|^d + C$이다.
- (다) 모든 $x \in A^*$와 $0 \le p < (|x| + 2)^r$인 모든 수 $p$에 대하여, $\overline{V} = p$이고 다른 변수가 모두 $0$인 배치에서 시작하면 $\mathcal{F}$는 출구 $f(x)[p]$로 끝난다.

(가)와 (나)에 의해 $0$부터 $|f(x)| + 1$까지 $f(x)$의 자리가 모두 묶음 $V$의 값이 된다. 이런 $\mathcal{F}$를 $f$의 **글자 프로그램**이라 하고 $r$를 그 **길이**라 한다.

**로그 공간 환원.** $L \subseteq A^*$, $K \subseteq B^*$라 하자. 로그 공간 함수 $f : A^* \to B^*$가 모든 $x \in A^*$에서 "$x \in L$인 것은 정확히 $f(x) \in K$일 때이다"를 만족하면, $f$가 $A$ 위의 언어 $L$을 $B$ 위의 언어 $K$로 **로그 공간에서 환원한다**(log-space reduces)고 한다. 이런 $f$가 있으면
$$
L \le_{\mathrm{L}} K
$$
로 쓴다. $\le_{\mathrm{p}}$와 같이 두 알파벳을 먼저 밝히고 쓴다. 언어의 모임 $\mathcal{D}$가 **로그 공간 환원에 대하여 아래로 닫혀 있다**는 것은, 모든 $A$, $B$와 $L \subseteq A^*$, $K \subseteq B^*$에 대하여 $L \le_{\mathrm{L}} K$이고 $K \in \mathcal{D}$이면 $L \in \mathcal{D}$라는 것이다.

다음이 성립한다. $f : A^* \to B^*$는 함수이다.

1. (묶음의 길이)
   - (i) 모든 수 $C$, $d$에 대하여, $r = 2C + d + 1$이면 (가)가 성립한다.
   - (ii) $f$가 로그 공간 함수라 하자. $C'$, $d'$, $r'$이 (가)와 (나)를 만족하는 수이고 $r' \ge 1$이면, 길이가 $r'$인 $f$의 글자 프로그램이 있다.
2. ($f(x)$를 입력으로 하여 돌리기) $f$가 로그 공간 함수이고 $r$가 $f$의 글자 프로그램의 길이라 하자.
   - (i) $\mathcal{Q}$가 $B$ 위의 비결정적 머리 프로그램이고 변수가 $m$개이면, 출구의 집합이 $\mathcal{Q}$와 같고 길이가 $r$인 묶음 $V_1, \dots, V_m$과 빌리는 변수를 가진 $A$ 위의 비결정적 머리 프로그램 $\mathcal{Q}_f$가 있어 다음이 성립한다. $x \in A^*$이고 $u$와 $u'$이 $f(x)$의 자리 $m$개의 열, $h$가 출구라 하자. $f(x)$에서 $\mathcal{Q}$가 변수의 값 $u$에서 시작해 값이 $u'$일 때 $h$로 끝나는 선택 단어가 있는 것은 정확히, $x$에서 $\mathcal{Q}_f$가 $\overline{V_i} = u_i$($1 \le i \le m$)에서 시작해 $\overline{V_i} = u'_i$($1 \le i \le m$)일 때 $h$로 끝나는 선택 단어가 있을 때이다. $\mathcal{Q}$가 결정적이면 $\mathcal{Q}_f$도 결정적이다.
   - (ii) $k, r' \ge 1$이고 $W$, $V_1, \dots, V_k$가 변수를 함께 쓰지 않는 묶음으로서 $W$의 길이가 $r'$, $V_1, \dots, V_k$의 길이가 $r$라 하자. $x \in A^*$에서 $M = |f(x)|$로 둘 때, $\overline{W} < (M + 2)^k$이면 $\operatorname{dig}_{M+2}(\overline{V_1}, \dots, \overline{V_k}) = \overline{W}$이고 $\overline{V_i} \le M + 1$이 되게 $V_1, \dots, V_k$를 바꾸고 한 출구로, $\overline{W} \ge (M + 2)^k$이면 다른 출구로 끝나는 결정적인 머리 프로그램이 있다. 이 프로그램은 $W$를 바꾸지 않고 늘 끝난다.
3. ($\mathsf{L}$과 $\mathsf{NL}$) $f$가 로그 공간 함수이고 $K \subseteq B^*$라 하자. $K \in \mathsf{L}$이면 $\{x \in A^* : f(x) \in K\} \in \mathsf{L}$이고, $K \in \mathsf{NL}$이면 $\{x \in A^* : f(x) \in K\} \in \mathsf{NL}$이다.
4. (합성) $f : A^* \to B^*$와 $g : B^* \to E^*$가 로그 공간 함수이면 $x$에서 값이 $g(f(x))$인 함수도 로그 공간 함수이다.
5. (다항 시간) 로그 공간 함수는 $\mathsf{FP}$의 원소이다.
6. (환원) $L \subseteq A^*$, $K \subseteq B^*$, $J \subseteq E^*$라 하자.
   - (i) $L \le_{\mathrm{L}} L$이다. $L \le_{\mathrm{L}} K$이고 $K \le_{\mathrm{L}} J$이면 $L \le_{\mathrm{L}} J$이다.
   - (ii) $L \le_{\mathrm{L}} K$이면 $L \le_{\mathrm{p}} K$이고, $A^* - L \le_{\mathrm{L}} B^* - K$이다.
   - (iii) $\mathsf{L}$, $\mathsf{NL}$, $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{PSPACE}$, $\mathsf{EXP}$는 모두 로그 공간 환원에 대하여 아래로 닫혀 있다.
7. (처음의 예)
   - (i) $A \subseteq B$이면 $x$에서 값이 $x$인 함수 $A^* \to B^*$는 로그 공간 함수이다. $u \in B^*$를 정했을 때 값이 늘 $u$인 함수도 그렇다.
   - (ii) $S \subseteq A^*$가 $\mathsf{L}$에 속하고 $f, g : A^* \to B^*$가 로그 공간 함수이면, $S$에서 $f(x)$이고 $A^* - S$에서 $g(x)$인 함수도 로그 공간 함수이다.
   - (iii) $L \in \mathsf{L}$, $L \subseteq A^*$이고 $K \ne \emptyset$, $K \ne B^*$이면 $L \le_{\mathrm{L}} K$이다.
:::

:::english
Positions, the letters $x[p]$, (nondeterministic) multihead programs, exits, blocks $V$ and their values $\overline{V}$ are as in "multihead programs", and $\mathsf{L}$, $\mathsf{NL}$, $\mathsf{PSPACE}$ as in "space complexity classes". Numbers and input alphabets are as in "time and space of a Turing machine", the letters $\square$ and ${\blacktriangleright}$ as in "Turing machine", $\mathsf{FP}$ as in "polynomial-time functions", $\le_{\mathrm{p}}$ as in "polynomial-time reduction", and languages as in "languages and operations on languages". $A$, $B$, $E$ are input alphabets and $\hat{B} = B \cup \{\square, {\blacktriangleright}\}$. The letter $y[p]$ of a word $y$ has been defined only for positions $p \le |y| + 1$. For numbers $p > |y| + 1$ we put $y[p] = \square$. Then $y[p] = \square$ if and only if $p > |y|$.

**Log-space computable functions.** A function $f : A^* \to B^*$ is **log-space computable** if there are numbers $C$, $d$, $r$ ($r \ge 1$) and a deterministic multihead program $\mathcal{F}$ over $A$, with set of exits $\hat{B}$ and with a designated block $V$ of length $r$, such that the following hold.
- (a) $C n^d + C + 1 < (n + 2)^r$ for all numbers $n$.
- (b) $|f(x)| \le C |x|^d + C$ for all $x \in A^*$.
- (c) For all $x \in A^*$ and all numbers $p$ with $0 \le p < (|x| + 2)^r$, when started from the configuration with $\overline{V} = p$ and all other variables $0$, $\mathcal{F}$ ends at the exit $f(x)[p]$.

By (a) and (b), all positions of $f(x)$, from $0$ to $|f(x)| + 1$, are values of the block $V$. Such an $\mathcal{F}$ is called a **letter program** of $f$ and $r$ its **length**.

**Log-space reductions.** Let $L \subseteq A^*$ and $K \subseteq B^*$. If a log-space computable function $f : A^* \to B^*$ satisfies "$x \in L$ if and only if $f(x) \in K$" for all $x \in A^*$, we say that $f$ **log-space reduces** the language $L$ over $A$ to the language $K$ over $B$. If there is such an $f$ we write
$$
L \le_{\mathrm{L}} K.
$$
As with $\le_{\mathrm{p}}$, the two alphabets are to be specified first. A class $\mathcal{D}$ of languages is **closed under log-space reductions** if for all $A$, $B$ and $L \subseteq A^*$, $K \subseteq B^*$, $L \le_{\mathrm{L}} K$ and $K \in \mathcal{D}$ imply $L \in \mathcal{D}$.

The following hold. Here $f : A^* \to B^*$ is a function.

1. (Length of the block)
   - (i) For all numbers $C$, $d$, (a) holds with $r = 2C + d + 1$.
   - (ii) Let $f$ be log-space computable. If $C'$, $d'$, $r'$ are numbers satisfying (a) and (b) and $r' \ge 1$, then $f$ has a letter program of length $r'$.
2. (Running on $f(x)$ as input) Let $f$ be log-space computable and $r$ the length of a letter program of $f$.
   - (i) If $\mathcal{Q}$ is a nondeterministic multihead program over $B$ with $m$ variables, there is a nondeterministic multihead program $\mathcal{Q}_f$ over $A$ with the same set of exits, with blocks $V_1, \dots, V_m$ of length $r$ and borrowed variables, such that the following holds. Let $x \in A^*$, let $u$ and $u'$ be sequences of $m$ positions of $f(x)$ and $h$ an exit. There is a choice word by which $\mathcal{Q}$ on $f(x)$, started with the values $u$, ends at $h$ with the values $u'$ if and only if there is a choice word by which $\mathcal{Q}_f$ on $x$, started with $\overline{V_i} = u_i$ ($1 \le i \le m$), ends at $h$ with $\overline{V_i} = u'_i$ ($1 \le i \le m$). If $\mathcal{Q}$ is deterministic, so is $\mathcal{Q}_f$.
   - (ii) Let $k, r' \ge 1$ and let $W$, $V_1, \dots, V_k$ be blocks no two of which share a variable, $W$ of length $r'$ and $V_1, \dots, V_k$ of length $r$. For $x \in A^*$ put $M = |f(x)|$. There is a deterministic multihead program that, if $\overline{W} < (M + 2)^k$, changes $V_1, \dots, V_k$ so that $\operatorname{dig}_{M+2}(\overline{V_1}, \dots, \overline{V_k}) = \overline{W}$ and $\overline{V_i} \le M + 1$ and ends at one exit, and if $\overline{W} \ge (M + 2)^k$ ends at another exit. This program does not change $W$ and always ends.
3. ($\mathsf{L}$ and $\mathsf{NL}$) Let $f$ be log-space computable and $K \subseteq B^*$. If $K \in \mathsf{L}$ then $\{x \in A^* : f(x) \in K\} \in \mathsf{L}$, and if $K \in \mathsf{NL}$ then $\{x \in A^* : f(x) \in K\} \in \mathsf{NL}$.
4. (Composition) If $f : A^* \to B^*$ and $g : B^* \to E^*$ are log-space computable, so is the function with value $g(f(x))$ at $x$.
5. (Polynomial time) Log-space computable functions are elements of $\mathsf{FP}$.
6. (Reductions) Let $L \subseteq A^*$, $K \subseteq B^*$, $J \subseteq E^*$.
   - (i) $L \le_{\mathrm{L}} L$. If $L \le_{\mathrm{L}} K$ and $K \le_{\mathrm{L}} J$, then $L \le_{\mathrm{L}} J$.
   - (ii) If $L \le_{\mathrm{L}} K$, then $L \le_{\mathrm{p}} K$ and $A^* - L \le_{\mathrm{L}} B^* - K$.
   - (iii) $\mathsf{L}$, $\mathsf{NL}$, $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{PSPACE}$, $\mathsf{EXP}$ are all closed under log-space reductions.
7. (First examples)
   - (i) If $A \subseteq B$, the function $A^* \to B^*$ with value $x$ at $x$ is log-space computable. For fixed $u \in B^*$, so is the function whose value is always $u$.
   - (ii) If $S \subseteq A^*$ belongs to $\mathsf{L}$ and $f, g : A^* \to B^*$ are log-space computable, so is the function equal to $f(x)$ on $S$ and to $g(x)$ on $A^* - S$.
   - (iii) If $L \in \mathsf{L}$, $L \subseteq A^*$ and $K \ne \emptyset$, $K \ne B^*$, then $L \le_{\mathrm{L}} K$.
:::

## 직관

아주 긴 책을 번역해 달라는 부탁을 받았는데 메모지가 손바닥만 하다고 합시다. 번역문 전체를 적어 둘 곳은 없습니다. 그래도 누가 "번역문의 $p$번째 글자가 무엇이냐"고 물으면 답할 수는 있습니다. 원문을 처음부터 보며 글자를 세다가 $p$번째에서 멈추면 됩니다. 로그 공간 함수가 이런 함수입니다. 결과를 한꺼번에 내놓지 않고, 자리를 받으면 그 자리의 글자 하나를 답합니다.

결과가 입력보다 훨씬 길 수 있으므로, 자리 $p$는 손가락 하나로 가리키지 못하고 손가락 $r$개의 묶음으로 적습니다. 정의의 (가)는 묶음이 충분히 길어 결과의 모든 자리를 적을 수 있다는 것입니다. 입력이 빈 단어이면 손가락 하나가 $0$과 $1$만 가리키므로 묶음의 값은 $2^r$보다 작습니다. 이때도 모자라지 않게 하려고 모든 $n$에서 부등식을 요구합니다.

환원을 이을 때 어려운 점은 가운데 결과를 적어 둘 곳이 없다는 것입니다. 해결책은 적어 두지 않는 것입니다. 뒤의 프로그램이 $f(x)$의 어느 글자를 보려 하면, 그때마다 $f$의 글자 프로그램을 처음부터 돌려 그 글자 하나만 얻고 잊습니다. 같은 글자를 수없이 다시 계산하게 되지만, 아끼려는 것은 시간이 아니라 메모지입니다.

다항 시간 환원으로 $\mathsf{L}$과 $\mathsf{NL}$을 견주려 하면 자가 너무 거칩니다. 환원하는 동안에 문제를 이미 다 풀어 버릴 수 있기 때문입니다. 로그 공간 환원은 그보다 약한 힘만 쓰는 환원이어서, $\mathsf{P}$ 안의 모임을 견줄 때 쓸 수 있습니다.

쓰기만 하는 출력 테이프를 따로 둔 기계로 로그 공간 함수를 정의하는 책도 있습니다. 이 강의에서는 그 정의를 쓰지 않습니다.

## 성질의 증명

:::proof
[[multihead-programs|머리 프로그램]]의 번호는 "MP"를 붙여 인용한다. 부품은 MP (2)로 잇는다. 길이가 다른 묶음을 함께 셈할 때는, 값이 $0$인 빌리는 변수를 짧은 묶음의 앞에 붙여 길이를 맞춘다. $\operatorname{dig}$의 정의에 의해 앞에 $0$을 붙여도 값은 같다. 거꾸로 길이가 $R$인 묶음의 값이 $(n + 2)^r$($r \le R$)보다 작으면, MP (3)의 유일성에 의해 앞의 $R - r$개의 변수는 $0$이고 마지막 $r$개의 변수로 된 묶음의 값이 같다. 글자 프로그램 $\mathcal{F}$를 부품으로 쓸 때는, 자리를 적은 묶음을 $\mathcal{F}$의 묶음 $V$에 복사하고 $\mathcal{F}$의 다른 변수를 $0$으로 한 뒤 시작한다. 이 변수들은 모두 새로 빌린 것이어서 자리를 적은 묶음은 바뀌지 않는다. $\hat{B}$는 유한집합이므로 얻은 글자는 흐름표의 자리로 기억한다.

**(1)** (i) $n^d \le (n + 2)^d$이고 $1 \le (n + 2)^d$이므로 $C n^d + C + 1 \le (2C + 1)(n + 2)^d$이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 지수법칙과 $2C + 1 < 2^{2C + 1} \le (n + 2)^{2C + 1}$에서 이것은 $(n + 2)^{2C + d + 1}$보다 작다. $n = 0$, $d = 0$일 때 $0^0 = 1$이고 이때도 같다.

(ii) $\mathcal{F}$를 길이가 $r$인 글자 프로그램이라 하자. 길이가 $r'$인 묶음 $V'$이 자리를 적고 있다고 하자. $r' \le r$이면 $V'$을 앞에 $0$을 붙여 $V$에 복사하고 $\mathcal{F}$를 한다. $r' > r$이면 $V'$의 앞의 $r' - r$개의 변수가 모두 $0$인지 본다. 모두 $0$이면 나머지 $r$개를 $V$에 복사하고 $\mathcal{F}$를 한다. $0$이 아닌 것이 있으면 $\overline{V'} \ge (|x| + 2)^r > |f(x)| + 1$이므로 출구 $\square$로 끝난다. $V'$ 말고는 처음에 모두 $0$이고, $\mathcal{F}$의 변수는 새로 빌린 것이다. $C'$, $d'$, $r'$이 (가)와 (나)를 만족하므로 이것은 길이가 $r'$인 글자 프로그램이다.

**(2)** $x \in A^*$, $N = |x| + 2$, $M = |f(x)|$라 하자. (가)와 (나)에 의해 $M + 1 < N^r$이다.

(i) $\mathcal{Q}$의 상태마다 흐름표에 자리를 하나 둔다. $\mathcal{Q}$의 출구의 자리에서는 그 출구로 간다. 다른 상태 $q$의 자리에서는 다음을 한다. $i = 1, \dots, m$에 대하여 $f$의 글자 프로그램으로 $f(x)[\overline{V_i}]$를 얻고, MP (3)의 (i)로 모든 쌍 $i$, $j$에서 $\overline{V_i} = \overline{V_j}$인지 본다. MP (2)의 (iii)으로 $a$를 고른다($\mathcal{Q}$가 결정적이면 고르지 않는다). 얻은 글자들과 같음의 관계에 $\mathcal{Q}$의 $\delta_a$를 써서 새 상태와 명령 $\kappa_1, \dots, \kappa_m$을 정한다. 새 묶음 $V'_1, \dots, V'_m$에 새 값을 만든다. "$0$으로"이면 $0$, "$j$를 따라"이면 $\overline{V_j}$로 한다. "$+1$"이면 $\overline{V_i}$를 복사하고, 그 자리의 글자가 $\square$가 아니면 $1$ 늘린다. "$-1$"이면 $\overline{V_i}$를 복사하고 MP (3)의 (ii)로 $1$ 줄인다($0$이면 그대로이다). 끝으로 $V'_i$를 $V_i$에 복사하고 새 상태의 자리로 간다.

$\overline{V_i}$가 $f(x)$의 자리일 때, 그 자리의 글자가 $\square$인 것은 정확히 $\overline{V_i} = M + 1$일 때이다. 따라서 $1$ 늘린 값은 $\overline{V_i} + 1$과 $M + 1$ 가운데 작은 것이고 $N^r$보다 작아 넘치지 않는다. 그러므로 상태의 자리에서 다음 상태의 자리까지 가면 $\overline{V_1}, \dots, \overline{V_m}$은 $\mathcal{Q}$의 $\delta_a$에 의한 다음 배치의 값이 된다. 상태의 자리에서 다음 상태의 자리까지는 유한 번의 걸음이고, 그 사이에 두 선택이 다른 일을 하는 것은 $a$를 고르는 한 걸음뿐이다. 고르는 걸음의 글자를 차례로 모은 것이 $\mathcal{Q}$의 선택 단어가 되게 두 프로그램의 선택 단어가 대응하므로 결론을 얻는다.

(ii) 길이 $R = \max(r, r') + 1$인 묶음들을 빌려 쓴다. 먼저 묶음 $T$를 $1$로 하고, $f$의 글자 프로그램으로 얻은 $f(x)[\overline{T}]$가 $\square$가 될 때까지 $1$씩 늘린다. $T$의 값은 $M + 1$에서 처음 멈춘다. 이 값은 $N^r$보다 작으므로 글자 프로그램에 줄 수 있다. 한 번 더 늘리면 $\overline{T} = M + 2 \le N^r < N^R$이다. $\overline{W}$를 $M + 2$로 나누어 나머지를 $d_k$로 하고, 몫을 다시 나누어 나머지를 $d_{k-1}$로 하는 일을 $k$번 하여 $d_k, \dots, d_1$과 마지막 몫 $t$를 얻는다(MP (3)의 (iii)). $\operatorname{dig}$의 정의에 의해
$$
\begin{aligned}
\overline{W} = {} &t (M + 2)^k \\
&+ \operatorname{dig}_{M+2}(d_1, \dots, d_k)
\end{aligned}
$$
이고, MP (3)의 첫 부분의 증명에서와 같이 둘째 항은 $(M + 2)^k$보다 작다. 따라서 $t = 0$인 것은 $\overline{W} < (M + 2)^k$인 것과 같다. $t \ge 1$이면 다른 출구로 끝난다. $t = 0$이면 $d_i \le M + 1 < N^r$이므로 $d_i$를 적은 묶음의 마지막 $r$개의 변수를 $V_i$에 복사하고 끝난다.

**(3)** $K \in \mathsf{L}$이면 MP (4)에 의해 $B$ 위의 언어 $K$를 결정하는 머리 프로그램 $\mathcal{Q}$가 있다. $\mathcal{Q}_f$를 모든 변수가 $0$인 배치에서 시작하면 $\overline{V_i} = 0$이다. (2)의 (i)에 의해 $\mathcal{Q}_f$는 $f(x) \in K$이면 $q_+$로, 아니면 $q_-$로 끝나므로 $\{x \in A^* : f(x) \in K\}$를 결정하고, 다시 MP (4)를 쓴다. $K \in \mathsf{NL}$이면 MP (5)와 수용하는 비결정적 머리 프로그램으로 같은 말을 한다.

**(4)** $h(x) = g(f(x))$라 하자. $|f(x)|$와 $|g(y)|$의 상한이 다항식으로 유계이므로, [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)의 (iii)과 (iv)에 의해 $|h(x)| \le C |x|^d + C$인 수 $C$, $d$가 있다. (1)의 (i)의 $r'$을 잡는다. $\mathcal{G}$를 길이가 $r_g$인 $g$의 글자 프로그램, $V = (i_1, \dots, i_{r_g})$를 그 묶음이라 하자. 자리 $p$를 적은 길이 $r'$인 묶음 $W$에서 시작하여 다음을 한다. $M = |f(x)|$라 하고, (2)의 (ii)를 $k = r_g$로 쓴다. $p \ge (M + 2)^{r_g}$이면 (가)와 (나)에 의해 $p > |g(f(x))| + 1$이므로 출구 $\square$로 끝난다. 아니면 $\operatorname{dig}_{M+2}$의 값이 $p$인 $f(x)$의 자리 $r_g$개를 얻는다. 이것을 $\mathcal{G}_f$에서 $\mathcal{G}$의 변수 $i_1, \dots, i_{r_g}$를 맡은 묶음에 두고 다른 변수를 $0$으로 하면, $\mathcal{G}$가 $f(x)$에서 $\overline{V} = p$이고 다른 변수가 $0$인 배치에서 시작하는 것에 해당한다. (2)의 (i)에 의해 $\mathcal{G}_f$는 출구 $g(f(x))[p]$로 끝난다.

**(5)** $f$가 $C$, $d$와 길이 $r$인 글자 프로그램 $\mathcal{F}$로 로그 공간 함수라 하자. $c$를 $A \cup \{1\}$에 속하지 않고 $\square$도 ${\blacktriangleright}$도 아닌 정수, $A' = A \cup \{1, c\}$라 하고, $b \in B$마다
$$
\begin{aligned}
E_b = \{x c 1^p :{} &x \in A^*,\ p \ge 0, \\
&f(x)[p] = b\}
\end{aligned}
$$
로 둔다. $E_b \in \mathsf{L}$을 보인다. $y \in A'^*$에 대하여 $A^*$에 속하는 $y$의 가장 긴 앞부분을 $h(y)$라 하자. $h : A'^* \to A^*$는 로그 공간 함수이다. $|h(y)| \le |y|$이므로 $C = d = 1$로 두고 (1)의 (i)의 $r$를 쓴다. 글자 프로그램은 자리 $p$가 $0$이면 ${\blacktriangleright}$를 답하고, $p > |y| + 1$이면 $\square$를 답한다. 아니면 변수 하나를 자리 $1, 2, \dots, p$로 옮기며, $A$에 속하지 않는 글자를 만나면 $\square$를, 자리 $p$까지 모두 $A$의 글자이면 자리 $p$의 글자를 답한다.

$E_b$를 결정하는 $A'$ 위의 머리 프로그램은 다음과 같다. 변수 하나로 입력 $y$를 훑어 $y = x c 1^p$($x \in A^*$) 꼴인지 본다. 아니면 거부한다. $c$ 뒤의 $1$을 세어 $\overline{W} = p$로 한다. $p \le |y|$이므로 $W$의 길이는 $1$이면 된다. 이때 $h(y) = x$이다. $h$에 대한 (2)의 (ii)를 $k = r$로 쓴다. $p \ge (|x| + 2)^r$이면 $f(x)[p] = \square$이므로 거부한다. 아니면 얻은 $x$의 자리 $r$개를 $\mathcal{F}$의 묶음에 두고 $\mathcal{F}_h$를 하여, 출구가 $b$이면 수용하고 아니면 거부한다. (2)의 (i)에 의해 이 프로그램은 늘 끝나고 $E_b$를 결정한다. MP (4)에 의해 $E_b \in \mathsf{L}$이고, 공간 복잡도 모임의 (6)에 의해 $E_b \in \mathsf{P}$이다.

$x c 1^p$은 $(x, 1^p)$을 $c$로 묶은 단어이므로 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (8)의 (ii)에 의해 관계 $f(x)[p] = b$는 $(x, 1^p)$의 관계로서 $\mathsf{P}$에 속한다. 그 항목의 (3)과 (4)에 의해, $f(x)[i + 1]$이 $B$의 원소이면 그 글자이고 아니면 $\varepsilon$인 $(1^i, x)$의 함수는 $\mathsf{FP}$의 원소이다. $w = 1^{C|x|^d + C}$은 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (iv)에 의해 $\mathsf{FP}$의 함수로 얻는다. [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (2)의 (i)로 $i = 0, \dots, |w| - 1$의 값을 이으면 $f(x)$이다. $|f(x)| \le |w|$이기 때문이다. 따라서 $f \in \mathsf{FP}$이다.

**(7)** (i) $x$에서 값이 $x$인 함수는 $C = d = 1$이고, 자리 $p$가 $|x| + 1$보다 크면 $\square$를 답하고 아니면 변수 하나를 $p$로 옮겨 그 글자를 답한다. $p \le |x| + 1$이면 묶음의 마지막 변수의 값이 $p$이다. 값이 $u$인 함수는 $C = |u|$, $d = 0$이고, $p$를 $0, 1, \dots, |u|$와 견주어 답한다. $|u| < 2^{|u|}$이고 (1)의 (i)의 $r$는 $|u|$보다 크므로 이 상수들을 묶음의 값으로 둘 수 있다.

(ii) $|f(x)|$와 $|g(x)|$의 상한을 더한 것은 다항식으로 유계이므로 두 함수에 함께 쓸 수 있는 $C$, $d$와 $r$를 (1)의 (i)로 잡고, (1)의 (ii)로 길이가 $r$인 두 글자 프로그램을 얻는다. MP (4)의 $S$를 결정하는 프로그램을 새 변수에서 하고, 그 답에 따라 둘 가운데 하나를 한다.

(iii) $u \in K$, $v \in B^* - K$를 하나씩 정하고 (i)과 (ii)로 $L$에서 $u$, $A^* - L$에서 $v$인 함수를 쓴다.

**(6)** (i) (7)의 (i)과 (4)이다. (ii) (5)에 의해 같은 $f$가 다항 시간 환원이다. $x \in A^* - L$인 것은 $f(x) \in B^* - K$인 것과 같다. (iii) $\mathsf{L}$과 $\mathsf{NL}$은 (3)이다. $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$는 (ii)와 [[polynomial-time-reduction|다항 시간 환원]]의 (4)이고, $\mathsf{PSPACE}$는 (5)와 [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 (8)의 (i)이다.
:::

## 예시와 반례

:::example[뒤집은 단어]
$A^*$에서 $x$를 거꾸로 적은 단어를 값으로 하는 함수는 로그 공간 함수입니다. 길이는 $|x|$ 그대로입니다. 자리 $p$를 받으면, $p = 0$일 때 ${\blacktriangleright}$, $p > n$일 때 $\square$를 답합니다. $1 \le p \le n$이면 자리 $n + 1$에서 왼쪽으로 $p$칸 간 자리 $n + 1 - p$의 글자를 답합니다. $x = 011$이면 $p = 1$에서 자리 $3$의 $1$, $p = 3$에서 자리 $1$의 $0$을 답하므로 결과는 $110$입니다. 뒤집은 단어를 어디에도 적지 않았습니다.
:::

:::example[입력을 제곱만큼 되풀이하기]
$x$에서 값이 $x$를 $n = |x|$번 이어 붙인 단어 $x^n$인 함수도 로그 공간 함수입니다. 길이는 $n^2$이고, $C = 1$, $d = 2$입니다. (1)의 (i)은 $r = 5$를 주지만 $n^2 + 2 < (n + 2)^2$이 모든 $n$에서 성립하는지 보면 $n = 0$에서 $2 < 4$이고 $n \ge 1$에서도 $4n + 2 > 0$이므로 $r = 2$로도 충분합니다. $1 \le p \le n^2$이면 $p - 1$을 $n$으로 나눈 나머지에 $1$을 더한 자리의 글자를 답합니다.
:::

:::counterexample[글자마다 답할 수 있어도 결과가 너무 길면 안 된다]
$x$에서 값이 $1^{2^n}$($n = |x|$)인 함수는 로그 공간 함수가 아닙니다. (나)를 만족하는 $C$와 $d$가 없기 때문입니다. $2^n$은 어떤 다항식보다도 커집니다. 로그 공간 함수가 모두 $\mathsf{FP}$의 원소라는 (5)에서도 알 수 있습니다. 다항 시간 함수의 결과는 길이가 다항식 이하입니다.
:::

:::counterexample[공집합과 전체로는 환원되지 않는다]
(7)의 (iii)에서 $K \ne \emptyset$과 $K \ne B^*$를 뺄 수 없습니다. $A = B = \{1\}$이고 $L = \{1\}$이라 합시다. $L \in \mathsf{L}$입니다. $K = \emptyset$이면 $1 \in L$인데 $f(1) \in K$일 수 없고, $K = B^*$이면 $\varepsilon \notin L$인데 $f(\varepsilon) \in K$입니다.
:::

## 확인 질문

:::check[합성에서 가운데 단어를 작업 테이프에 적어 두면 왜 안 될까요?]
$f(x)$의 길이가 $n$의 다항식만큼 될 수 있기 때문입니다. 이를테면 길이가 $n^2$인 단어를 적으려면 칸이 $n^2$개 필요하고, 이것은 $\ell(n)$의 상수배를 넘습니다. (4)의 증명은 $f(x)$를 적지 않고, $f(x)$의 자리만 묶음에 적습니다. 자리는 $n + 2$의 정해진 거듭제곱보다 작은 수이므로 묶음에 들어갑니다.
:::

:::check[정의의 (가)에서 상한에 1을 더한 것까지 묶음에 들어가게 한 까닭은 무엇일까요?]
$f(x)$를 입력으로 하여 프로그램을 돌릴 때, 머리는 마지막 글자의 다음 자리 $|f(x)| + 1$까지 가서 $\square$를 읽습니다. 그 자리도 묶음의 값이 되어야 단어가 끝났다는 것을 알 수 있습니다. (2)의 (i)에서 "$+1$"이 넘치지 않는 것도 이 덕분입니다.
:::
