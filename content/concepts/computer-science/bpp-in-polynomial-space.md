---
title: BPP 는 다항 공간에 있다
title_en: BPP Is Contained in PSPACE
aliases: [BPP 와 PSPACE, BPP 와 EXP, 동전 단어 모두 세기, "BPP in PSPACE", "BPP in EXP", counting accepting coin strings]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 동전 단어를 하나씩 모두 시험하며 수용하는 것의 개수를 이진 표기로 세면, 지수만큼 많은 단어를 보더라도 칸은 다항식만큼만 든다. 그래서 수용 확률이 정해진 분수 이상인 입력의 언어는 다항 공간에 결정되고, BPP 는 PSPACE 에, 따라서 EXP 에 포함된다. BPP 의 언어는 모두 결정할 수 있으므로 P/poly 에는 BPP 에 속하지 않는 언어가 있다.
requires: [randomized-polynomial-time, error-reduction-for-bpp, iteration-in-bounded-space, space-complexity-classes, exponential-time, polynomial-size-circuits, adleman-theorem, halting-problem, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, bernoulli-inequality, order-properties-of-reals]
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:33128–33143 (BPP ⊆ PSPACE), 33212–33217, 33263–33266 (연습문제)"
    checked: original
    note: "동전 단어를 모두 돌며 수용하는 것의 개수를 세고 절반과 견준다. 증명의 길이 같다. 이 항목은 되풀이와 계수기에 드는 칸을 앞 항목의 진술로 어림하고, 개수를 임의의 분수와 견주는 (2)를 따로 진술한다. 반례 '시험한 답을 모두 적어 두면'은 되풀이 사이에 무엇이 남아 있어야 하는지를 묻는 출처의 연습문제(33263 줄)와 같은 내용이다. 예시 '동전 단어 여덟 개를 차례로 시험하기'는 동전 세 번의 여덟 갈래 가운데 다섯이 수용해 오류 1/3 의 조건에 맞지 않는 연습문제(33212 줄)와 같은 발상이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Counting/Space.lean:53 (PP_subset_PSPACE); Complexity/Computability/Complexity/Classes/PP.lean:112 (BPP_subset_PP)"
    checked: original
    note: "수용하는 단어의 정확한 개수를 이진 표기로 다항 공간에 얻고 두 배를 2 의 거듭제곱과 견준다. (2)의 둘째 언어를 분수 1/2 로 쓴 것과 같은 증명이다. 출처는 절반을 넘는지만 묻는 모임을 정의해 두 포함 관계를 잇지만, 이 항목은 그 모임을 정의하지 않는다."
  - ref: barak-introduction-tcs
    loc: "lec_17_model_rand.md:264–266, 285–302 (#BPPscenariosfig, #BPPEXP), 718–719; lec_11_running_time.md:831–850 (#Ppolyuncomputable)"
    checked: original
    note: "BPP ⊆ EXP 를 모든 동전을 늘어놓아 보인다고 설명하고 증명은 독자에게 맡긴다. BPP = EXP 일 가능성도 배제되지 않았다고 적는다. BPP 밖에도 다항식 크기의 회로를 갖는 함수가 있다는 말이 있다. (4)의 U 는 정지 문제를 단어의 길이로 옮긴 #Ppolyuncomputable 의 함수 UH 와 같은 발상이다."
proof: full
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
동전 단어, $\Pr_{|r| = m}$, $(\alpha, \beta)$-판정, $\mathsf{RP}$, $\mathsf{coRP}$, $\mathsf{BPP}$는 [[randomized-polynomial-time|RP 와 BPP]]의 것이고, 다항 공간 걸음으로 얻어진다는 것과 판정된다는 것은 [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]], $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]], $\mathsf{EXP}$는 [[exponential-time|지수 시간과 NP]]의 것이다. $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{P/poly}$는 [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]], $\operatorname{bin}$은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. $0^0 = 1$이다.

$A$는 입력 알파벳, $C$, $d$는 수이고 $p(n) = Cn^d + C$라 하자. $R \subseteq A^* \times \{0, 1\}^*$은 다항 공간 걸음으로 판정되는 관계이다. $\mathsf{P}$에 속하는 관계는 모두 그렇다. $x \in A^*$에 대하여
$$
\begin{aligned}
\operatorname{cnt}(x) = \bigl|\{&r \in \{0, 1\}^{p(|x|)} : \\
&R(x, r)\}\bigr|
\end{aligned}
$$
로 쓴다. 곧 $\Pr_{|r| = p(|x|)}[R(x, r)] = \operatorname{cnt}(x) / 2^{p(|x|)}$이다.

다음이 성립한다.

1. (개수 세기) $x \in A^*$에서 값이 $\operatorname{bin}(\operatorname{cnt}(x))$인 함수는 다항 공간 걸음으로 얻어진다.
2. (문턱과 견주기) $u$, $v$가 수이고 $v \ge 1$이면 두 언어
   $$
   \begin{aligned}
   &\{x \in A^* : \Pr_{|r| = p(|x|)}[R(x, r)] \ge \tfrac{u}{v}\}, \\
   &\{x \in A^* : \Pr_{|r| = p(|x|)}[R(x, r)] > \tfrac{u}{v}\}
   \end{aligned}
   $$
   는 $\mathsf{PSPACE}$에 속한다. 확률이 $\frac{u}{v}$에 아무리 가까운 $x$가 있어도 된다.
3. ($\mathsf{BPP}$)
   $$
   \mathsf{BPP} \subseteq \mathsf{PSPACE} \subseteq \mathsf{EXP}
   $$
   이다. 따라서 $\mathsf{RP}$와 $\mathsf{coRP}$도 $\mathsf{PSPACE}$에 포함된다.
4. ($\mathsf{P/poly}$와 견주기) $U = \{1^x : x \in \mathrm{K}\}$는 $\mathsf{P/poly}$에 속하지만 $\mathsf{BPP}$에는 속하지 않는다. 따라서 $\mathsf{BPP}$에 속하는 언어 $L \subseteq \{0, 1\}^*$ 전체의 집합은 $\mathsf{P/poly}$에 포함되고 $\mathsf{P/poly}$와 같지 않다.

$\mathsf{P} = \mathsf{BPP}$인지, $\mathsf{BPP} = \mathsf{PSPACE}$인지, $\mathsf{BPP} = \mathsf{EXP}$인지는 알려지지 않았다.
:::

:::english
Random strings, $\Pr_{|r| = m}$, $(\alpha, \beta)$-deciders, $\mathsf{RP}$, $\mathsf{coRP}$ and $\mathsf{BPP}$ are as in "the classes RP and BPP"; being obtained and being decided by a polynomial-space step as in "iteration and recursion in bounded space"; $\mathsf{PSPACE}$ as in "space complexity classes"; $\mathsf{EXP}$ as in "exponential time and NP". $\mathsf{P}$ is as in "polynomial-time function", $\mathsf{P/poly}$ as in "polynomial-size circuits and P/poly", $\operatorname{bin}$ as in "arithmetic on binary words", numbers and input alphabets as in "time and space of a Turing machine", and $\mathrm{K}$ as in "the halting problem". $0^0 = 1$.

Let $A$ be an input alphabet, $C$, $d$ numbers and $p(n) = Cn^d + C$. Let $R \subseteq A^* \times \{0, 1\}^*$ be a relation decided by a polynomial-space step. Every relation in $\mathsf{P}$ is of this kind. For $x \in A^*$ write
$$
\begin{aligned}
\operatorname{cnt}(x) = \bigl|\{&r \in \{0, 1\}^{p(|x|)} : \\
&R(x, r)\}\bigr|,
\end{aligned}
$$
so that $\Pr_{|r| = p(|x|)}[R(x, r)] = \operatorname{cnt}(x) / 2^{p(|x|)}$.

The following hold.

1. (Counting) The function with value $\operatorname{bin}(\operatorname{cnt}(x))$ at $x \in A^*$ is obtained by a polynomial-space step.
2. (Comparing with a threshold) If $u$, $v$ are numbers and $v \ge 1$, the two languages
   $$
   \begin{aligned}
   &\{x \in A^* : \Pr_{|r| = p(|x|)}[R(x, r)] \ge \tfrac{u}{v}\}, \\
   &\{x \in A^* : \Pr_{|r| = p(|x|)}[R(x, r)] > \tfrac{u}{v}\}
   \end{aligned}
   $$
   are in $\mathsf{PSPACE}$. There may be $x$ whose probability is arbitrarily close to $\frac{u}{v}$.
3. ($\mathsf{BPP}$)
   $$
   \mathsf{BPP} \subseteq \mathsf{PSPACE} \subseteq \mathsf{EXP}.
   $$
   Hence $\mathsf{RP}$ and $\mathsf{coRP}$ are also contained in $\mathsf{PSPACE}$.
4. (Comparison with $\mathsf{P/poly}$) $U = \{1^x : x \in \mathrm{K}\}$ is in $\mathsf{P/poly}$ but not in $\mathsf{BPP}$. Hence the set of all languages $L \subseteq \{0, 1\}^*$ in $\mathsf{BPP}$ is contained in $\mathsf{P/poly}$ and is not equal to $\mathsf{P/poly}$.

It is not known whether $\mathsf{P} = \mathsf{BPP}$, whether $\mathsf{BPP} = \mathsf{PSPACE}$, or whether $\mathsf{BPP} = \mathsf{EXP}$.
:::

## 직관

큰 강당에 들어온 사람의 수를 세는데 손에 쥔 계수기 하나만 있다고 합시다. 한 사람이 지나갈 때마다 단추를 누르면 되고, 앞에 지나간 사람들의 얼굴을 기억할 필요는 없습니다. 사람이 백만 명이어도 계수기의 숫자판은 일곱 자리면 됩니다. 여기서 지나가는 사람은 동전 단어이고, 단추를 누르는 것은 $R(x, r)$가 성립할 때입니다.

동전을 던지는 대신 동전 단어를 모두 시험해 보면 확률을 정확히 알 수 있습니다. 동전 단어는 $2^{p(n)}$개나 되므로 시간은 많이 듭니다. 그러나 한 단어를 시험하는 데 쓴 칸은 지우고 다음 단어에 다시 쓸 수 있습니다. 끝까지 남겨야 하는 것은 지금 시험하는 단어와 지금까지 센 수뿐이고, 둘 다 $p(n) + 1$글자 안에 적힙니다.

개수를 다 센 다음에는 그 수를 $2^{p(n)}$의 절반과 견주면 됩니다. 이 일도 이진 표기로 하면 다항 시간이면 되므로 칸도 다항식 안에 있습니다. (2)는 절반 대신 아무 분수와 견주어도 된다는 것까지 말합니다.

(2)에서 확률이 문턱 가까이에 있어도 된다는 점을 눈여겨보세요. $\mathsf{BPP}$의 정의는 확률이 $\frac{1}{3}$ 이하이거나 $\frac{2}{3}$ 이상이라고 요구하지만, 개수를 정확히 세는 방법에는 이런 간격이 필요 없습니다. 간격은 동전을 몇 번만 던져 보고 답하는 [[error-reduction-for-bpp|오류 확률 줄이기]]의 다수결에서 쓰입니다.

(4)는 [[adleman-theorem|애들먼의 정리]]를 거꾸로 할 수 없다는 말입니다. $\mathsf{P/poly}$의 조언은 아무리 알기 어려운 것이어도 되지만, $\mathsf{BPP}$의 언어는 시간이 오래 걸리더라도 결국 기계로 결정할 수 있습니다.

## 증명

:::idea
길이가 $p(|x|)$인 단어를 모두 보며 조건에 맞는 것의 개수를 다항 공간 걸음으로 얻는 도구가 이미 있다. 남은 일은 그 개수에 $v$를 곱한 수와 $u \cdot 2^{p(|x|)}$을 견주는 것이다.
:::

:::hint
$\operatorname{cnt}(x) / 2^{p(|x|)} \ge \frac{u}{v}$를 나눗셈이 없는 부등식으로 고쳐 보라. 양변의 이진 표기의 길이는 얼마나 되는가?
:::

:::proof
[[randomized-polynomial-time|RP 와 BPP]]의 번호는 "RB", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF"를 붙여 인용한다. IT의 알파벳 $B$는 $\{0, 1\}$로 둔다. $\mathsf{P}$에 속하는 관계가 다항 공간 걸음으로 판정된다는 것은 IT (3)의 (iv)이다.

**(1)** IT (8)의 (ii)를 $m = 0$으로 쓴 것이다.

**(2)** 관계
$$
\begin{aligned}
T = \{&(x, w) \in A^* \times \{0, 1\}^* : \\
&v \cdot \operatorname{val}(w) \ge u \cdot 2^{p(|x|)}\}
\end{aligned}
$$
를 보자. $\operatorname{val}$은 이진 표기로 읽은 값이다. BF (2)의 (iv)와 BF (1)의 (iii)에 의해 $x$에서 $0^{p(|x|)}$을 얻는 함수는 $\mathsf{FP}$의 원소이고, PF (6)의 (i), (iii)에 의해 $1\,0^{p(|x|)}$을 얻는 함수도 그렇다. BA (1)의 (iii)에 의해 이 단어의 값은 $2^{p(|x|)}$이다. 정해 둔 단어 $\operatorname{bin}(u)$, $\operatorname{bin}(v)$에 BA (2)의 곱을 쓰면 $\operatorname{bin}(v \cdot \operatorname{val}(w))$와 $\operatorname{bin}(u \cdot 2^{p(|x|)})$은 $(x, w)$에서 $\mathsf{FP}$의 원소인 함수의 값이다. 다시 BA (2)의 견주기와 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1), (4)에 의해 $T \in \mathsf{P}$이고, IT (3)의 (iv)에 의해 $T$는 $A^* \times \{0, 1\}^*$ 위에서 다항 공간 걸음으로 판정된다.

(1)의 함수를 $w$에 대입하자. IT (1)의 (v)와 IT (4)의 (i)에 의해 $(x, \operatorname{bin}(\operatorname{cnt}(x))) \in T$인 $x$ 전체는 $A^*$ 위에서 다항 공간 걸음으로 판정되고, IT (4)의 (iii)에 의해 $\mathsf{PSPACE}$에 속한다. BA (1)의 (i)에 의해 $\operatorname{val}(\operatorname{bin}(\operatorname{cnt}(x))) = \operatorname{cnt}(x)$이고, $v \ge 1$이고 $2^{p(|x|)} \ge 1$이므로 [[order-properties-of-reals|실수의 순서의 성질]]에 의해
$$
v \cdot \operatorname{cnt}(x) \ge u \cdot 2^{p(|x|)}
$$
인 것은 $\operatorname{cnt}(x) / 2^{p(|x|)} \ge \frac{u}{v}$인 것과 같다. 이것이 첫째 언어이다. 둘째 언어는 $T$의 $\ge$를 $>$로 바꾸어 같은 방법으로 얻는다. BA (2)에는 두 견주기가 모두 있다.

**(3)** $L \in \mathsf{BPP}$라 하자. $L \subseteq A^*$이고 $A$ 위의 언어 $L$의 $(\frac{2}{3}, \frac{1}{3})$-판정 $(R, C, d)$가 있는 $A$가 있다. $x \in L$이면 $\Pr_{|r| = p(|x|)}[R(x, r)] \ge \frac{2}{3} \ge \frac{1}{2}$이고, $x \notin L$이면 이 확률은 $\frac{1}{3}$ 이하이므로 $\frac{1}{2}$보다 작다. 따라서 $L$은 $u = 1$, $v = 2$인 (2)의 첫째 언어이고 $L \in \mathsf{PSPACE}$이다. $\mathsf{PSPACE} \subseteq \mathsf{EXP}$는 [[space-complexity-classes|공간 복잡도 모임]]의 (6)이고, $\mathsf{RP} \cup \mathsf{coRP} \subseteq \mathsf{BPP}$는 RB (5)이다.

**(4)** [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]]의 (5)의 (ii)에 의해 $U \in \mathsf{P/poly}$이다. $U \in \mathsf{BPP}$라 하면 (3)에 의해 $U \in \mathsf{EXP}$이다. $U \subseteq \{1\}^*$이므로 [[exponential-time|지수 시간과 NP]]의 (2)의 (i)에 의해, 어떤 수 $C', d' \ge 1$에 대하여 $\{1\}$ 위의 언어 $U$를 $2^{C'n^{d'} + C'}$ 시간 안에 결정하는 기계가 있다. 이것은 다항식 크기의 회로와 P/poly의 (5)의 (ii)에 어긋난다. 따라서 $U \notin \mathsf{BPP}$이다. $\mathsf{BPP}$에 속하는 언어 $L \subseteq \{0, 1\}^*$이 $\mathsf{P/poly}$에 속한다는 것은 [[adleman-theorem|애들먼의 정리]]의 (3)이다.
:::

## 예시와 반례

:::example[동전 단어 여덟 개를 차례로 시험하기]
$p(|x|) = 3$이고 $R(x, r)$인 $r$가 $001$, $011$, $100$, $110$, $111$이라 합시다. 계수기가 $000$부터 $111$까지 차례로 거치는 동안 센 수는 $0, 1, 1, 2, 3, 3, 4, 5$가 되고, 이진 표기로는 $\varepsilon, 1, 1, 10, 11, 11, 100, 101$입니다. 끝난 뒤 $\operatorname{cnt}(x) = 5$입니다.

$\frac{1}{2}$과 견줄 때는 $2 \cdot 5 = 10$과 $1 \cdot 8 = 8$을 견주어 "이상이다"를 얻습니다. $\frac{2}{3}$와 견줄 때는 $3 \cdot 5 = 15$와 $2 \cdot 8 = 16$을 견주어 "이상이 아니다"를 얻습니다. 확률 $\frac{5}{8}$는 $\frac{1}{3}$과 $\frac{2}{3}$ 사이에 있으므로 이 $R$은 $(\frac{2}{3}, \frac{1}{3})$-판정이 아니지만, (2)는 이런 $R$에서도 통합니다.
:::

:::counterexample[시험한 답을 모두 적어 두면]
개수를 세는 대신 $r$마다 답 $0$이나 $1$을 한 줄에 모두 적어 두었다가 나중에 살핀다고 합시다. $p(n) = n + 1$이면 줄의 길이가 $2^{n+1}$이 되어 칸이 다항식으로 유계가 아닙니다. 같은 일을 센 수의 이진 표기로 하면, 수가 $2^{p(n)}$ 이하이므로 길이가 $p(n) + 1$ 이하입니다. 다항 공간에 드는 까닭은 되풀이하는 횟수가 적어서가 아니라 되풀이 사이에 남기는 것이 짧아서입니다.
:::

:::counterexample[문턱에 아주 가까운 확률에 다수결을 쓰면]
$p = p(|x|) \ge 2$이고 $\operatorname{cnt}(x) = 2^{p-1} + 1$이라 합시다. 확률은 $\frac{1}{2} + (\frac{1}{2})^p$입니다. 개수를 세면 $\frac{1}{2}$보다 크다는 것을 곧바로 압니다. 다수결은 어떨까요? [[error-reduction-for-bpp|오류 확률 줄이기]]의 (4)를 $\varepsilon = \frac{1}{2} - (\frac{1}{2})^p$으로 쓰면
$$
4\varepsilon(1 - \varepsilon) = 1 - \frac{1}{4^{p-1}}
$$
이고, [[bernoulli-inequality|베르누이 부등식]]에 의해 $K \ge 1$번에 대한 오류의 어림 $(1 - \frac{1}{4^{p-1}})^K$은 $1 - \frac{K}{4^{p-1}}$ 이상입니다. 이 어림이 $\frac{1}{3}$ 이하가 되려면 $K \ge \frac{2}{3} \cdot 4^{p-1}$이어야 합니다. $p = 11$이면 $K$가 $699051$ 이상이어야 합니다. 되풀이의 횟수가 $p$에 대해 지수적으로 커지므로, (2)의 언어가 $\mathsf{BPP}$에 속한다는 결론은 이 방법으로 나오지 않습니다.
:::

## 확인 질문

:::check[P = PSPACE 라면 BPP 는 무엇과 같아질까요?]
$\mathsf{P}$와 같아집니다. [[randomized-polynomial-time|RP 와 BPP]]의 (5)에 의해 $\mathsf{P} \subseteq \mathsf{RP} \subseteq \mathsf{BPP}$이고 (3)에 의해 $\mathsf{BPP} \subseteq \mathsf{PSPACE}$이므로, 두 끝이 같으면 사이에 있는 것도 같습니다. 거꾸로 말하면 $\mathsf{P} \ne \mathsf{BPP}$를 증명하면 $\mathsf{P} \ne \mathsf{PSPACE}$도 증명한 것이 됩니다. 두 가지 모두 알려지지 않았습니다.
:::

:::check[확률이 정확히 1/2 인 입력 전체의 언어도 PSPACE 에 속할까요?]
속합니다. $u = 1$, $v = 2$인 (2)의 첫째 언어에서 둘째 언어를 뺀 것이기 때문입니다. 두 언어는 다항 공간 걸음으로 판정되고, [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 (1)의 (vi)과 (4)의 (i)에 의해 차집합도 그렇습니다. 직접 $2 \operatorname{cnt}(x) = 2^{p(|x|)}$인지 견주어도 됩니다.
:::
