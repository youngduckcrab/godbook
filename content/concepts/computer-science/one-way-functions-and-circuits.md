---
title: 일방향 함수와 NP의 회로
title_en: One-Way Functions and Circuits for NP
aliases: [일방향 함수와 P/poly, 점근적 일방향 함수, asymptotic one-way function, inverting functions with NP circuits]
kind: theorem
field: computer-science
msc: ["68Q15", "94A60"]
level: undergrad
summary: 다항 시간 함수 f 의 출력의 길이가 입력의 길이로 정해진다고 하자. NP 에 속하는 언어가 모두 다항식 크기의 회로를 가지면, 모든 길이에서 f 를 언제나 거꾸로 푸는 다항식 크기의 회로가 있음을 증명한다. 그래서 큰 길이마다 다항식 크기의 공격자를 견디는 다항 시간 함수가 하나라도 있으면 NP 는 P/poly 에 들지 않고 P 와 NP 는 다르다.
requires: [polynomial-time-function, time-and-space-of-a-turing-machine, class-np, polynomial-size-circuits, boolean-circuit, one-way-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "1.3절 끝, p. 6; 9.1절, Definition 34, p. 52"
    checked: original
    note: "Definition 34 는 다항 시간 함수가 점근적으로 일방향이라는 것을 정의한다. 이 항목의 점근적 정의는 길이마다의 (s, ε)-일방향을 모아 적은 것이다. 정리와 증명은 이 사이트의 회로와 NP 의 항목으로 썼다. 일방향 함수가 있음을 증명하면 P ≠ NP 도 증명된다는 말이 p. 6 에 있고, (2)가 그 말을 이 강의의 정의로 적은 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_02_computational-security.md:338–349, 351–365 (#PNPcipherthm)"
    checked: original
    note: "P = NP 이면 열쇠보다 긴 원문을 안전하게 암호화할 수 없다는 정리를 증명의 뼈대만 적는다. 이 항목은 같은 생각을 일방향 함수와 회로에 대하여 증명한다. P ≠ NP 가 증명되지 않았다는 말도 그 자리에 있다. 정리의 앞에는 짧은 열쇠의 암호가 있다는 추측을 증명하면 P 와 NP 의 문제가 풀린다는 말이 있고, 그 추측을 일방향 함수의 존재와 잇는 각주가 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\mathsf{P/poly}$는 [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]], 회로와 크기는 [[boolean-circuit|불 회로]], $(s, \varepsilon)$-일방향은 [[one-way-function|일방향 함수]]의 것이다. $n$은 $1$ 이상인 정수를 나타낸다.

$f : \{0, 1\}^* \to \{0, 1\}^*$가 $\mathsf{FP}$의 원소이고, $|x| = n$이면 $|f(x)| = m(n)$인 함수 $m$이 있으며 모든 $n \ge 1$에서 $m(n) \ge 1$이라 하자. $f$를 길이 $n$인 단어에 제한한 함수를
$$
f_n : \{0, 1\}^n \to \{0, 1\}^{m(n)}
$$
으로 쓴다. 다항식으로 유계인 모든 함수 $s$와 모든 정수 $d \ge 1$에 대하여, $n \ge N$인 모든 $n$에서 $f_n$이 $(s(n), n^{-d})$-일방향인 $N$이 있으면 $f$가 **점근적으로 일방향**(asymptotically one-way)이라 한다.

다음이 성립한다.

1. (회로가 있으면 언제나 거꾸로 푼다) $L \subseteq \{0, 1\}^*$이고 $\mathsf{NP}$에 속하는 언어 $L$이 모두 $\mathsf{P/poly}$에 속한다고 하자. 그러면 수 $C$, $c$가 있어, 모든 $n \ge 1$에 대하여 입력이 $m(n)$개, 출력이 $n$개이고 크기가 $Cn^c + C$ 이하인 회로 $I_n$으로서 모든 $x \in \{0, 1\}^n$에서
   $$
   f(I_n(f(x))) = f(x)
   $$
   인 것이 있다.
2. (점근적으로 일방향이면) $f$가 점근적으로 일방향이면 $L \subseteq \{0, 1\}^*$이고 $\mathsf{NP}$에 속하지만 $\mathsf{P/poly}$에 속하지 않는 언어 $L$이 있다. 특히 $\mathsf{P} \ne \mathsf{NP}$이다.
:::

:::english
$\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time functions", polynomially bounded as in "time and space of a Turing machine", $\mathsf{NP}$ as in "certificates and NP", $\mathsf{P/poly}$ as in "polynomial-size circuits and P/poly", circuits and size as in "Boolean circuits", and $(s, \varepsilon)$-one-way as in "one-way functions". The letter $n$ denotes an integer at least $1$.

Let $f : \{0, 1\}^* \to \{0, 1\}^*$ be an element of $\mathsf{FP}$, and suppose there is a function $m$ such that $|f(x)| = m(n)$ whenever $|x| = n$, with $m(n) \ge 1$ for all $n \ge 1$. Write
$$
f_n : \{0, 1\}^n \to \{0, 1\}^{m(n)}
$$
for the restriction of $f$ to words of length $n$. If for every polynomially bounded function $s$ and every integer $d \ge 1$ there is $N$ such that $f_n$ is $(s(n), n^{-d})$-one-way for all $n \ge N$, then $f$ is called **asymptotically one-way**.

The following hold.

1. (With circuits one can always invert) Suppose that every language $L \subseteq \{0, 1\}^*$ in $\mathsf{NP}$ is in $\mathsf{P/poly}$. Then there are numbers $C$, $c$ such that for every $n \ge 1$ there is a circuit $I_n$ with $m(n)$ inputs, $n$ outputs and size at most $Cn^c + C$ satisfying
   $$
   f(I_n(f(x))) = f(x)
   $$
   for all $x \in \{0, 1\}^n$.
2. (If $f$ is asymptotically one-way) If $f$ is asymptotically one-way, then there is a language $L \subseteq \{0, 1\}^*$ that is in $\mathsf{NP}$ but not in $\mathsf{P/poly}$. In particular $\mathsf{P} \ne \mathsf{NP}$.
:::

## 직관

함숫값 $y$를 주고 "$f(x) = y$인 $x$를 찾아라"라고 하면, 답이 맞는지 확인하는 일은 쉽습니다. $f(x)$를 계산해 견주면 됩니다. 확인이 쉬운 물음이 바로 $\mathsf{NP}$의 물음입니다. 그러니 $\mathsf{NP}$의 물음에 모두 빨리 답할 수 있다면 일방향 함수는 있을 수 없습니다.

다만 $\mathsf{NP}$의 물음은 "있는가, 없는가"이고 우리가 찾는 것은 $x$ 자체입니다. 이 틈은 글자를 하나씩 물어 메웁니다. "첫 글자가 $1$인 $x$가 있는가?" 답이 그렇다이면 $1$, 아니면 $0$으로 정하고, 다음에는 "여기까지 정한 글자로 시작하고 그다음 글자가 $1$인 $x$가 있는가?"를 묻습니다. $n$번 물으면 $x$가 모두 정해집니다. [[search-and-decision-for-sat|SAT의 답을 찾는 문제]]에서 쓴 방법과 같습니다.

(2)는 이 말을 뒤집은 것입니다. 점근적으로 일방향인 함수가 있다고 증명하는 사람은 그 자리에서 $\mathsf{P} \ne \mathsf{NP}$도 증명한 것이 됩니다. 그래서 이 강의는 그런 함수가 있다고 말하지 않고, 모든 정리를 "이 함수가 일방향이면"으로 시작합니다.

점근적으로 일방향이라는 정의는 $f_n$을 거꾸로 푸는 확률에 [[negligible-function|점근적 안전성]]을 적용한 것과 같은 말입니다. 다항식으로 유계인 $s$마다 $c$가 있어 큰 $n$에서 $s(n) \le n^c$이기 때문입니다.

거꾸로 $\mathsf{P} \ne \mathsf{NP}$에서 일방향 함수가 나오는지는 알려지지 않았습니다. $\mathsf{P} \ne \mathsf{NP}$는 어려운 입력이 어딘가에 있다는 말이고, 일방향은 고르게 뽑은 입력에서 거의 언제나 어렵다는 말이기 때문입니다.

## 증명

:::idea
$1^n$, $y$, 앞부분을 한 단어로 묶어 "이 앞부분을 잇는 $x$ 가운데 $f(x) = y$인 것이 있는가"를 $\mathsf{NP}$의 언어로 만든다. 묶은 단어의 길이가 $n$에만 달려 있게 하면 길이 하나의 회로를 $n$번 이어 쓸 수 있다.
:::

:::hint
앞부분의 길이 $i$는 $1$부터 $n$까지 바뀐다. $1^i 0^{n-i}$을 함께 적고 앞부분의 뒤를 $0$으로 채우면 묶은 단어의 길이는 얼마인가?
:::

:::hint
$y = f(x)$인 $x$가 있다고 하자. 지금까지 정한 글자로 시작하는 답이 있다는 것이 한 걸음 뒤에도 유지되는가?
:::

:::proof
**언어.** $n \ge 1$, $1 \le i \le n$, $y \in \{0, 1\}^{m(n)}$, $u \in \{0, 1\}^n$에 대하여
$$
z = 1^n\,0\,y\,1^i\,0^{n-i}\,u
$$
로 두자. $z$의 길이는
$$
N(n) = 3n + 1 + m(n)
$$
이고 $i$와 관계가 없다. $f(x) = y$이고 $x$와 $u$의 처음 $i$글자가 같은 $x \in \{0, 1\}^n$이 있는 이런 $z$ 전체의 언어를 $L$이라 하자.

$L \in \mathsf{NP}$이다. $z \in \{0, 1\}^*$와 $x \in \{0, 1\}^*$에 대하여, $z$의 처음부터 이어진 $1$의 개수를 $n$이라 할 때 $n \ge 1$이고 $z$에 $0$이 나오며 $|x| = n$이고, $z$에서 $1^n 0$을 지운 단어가 $f(x)v u$ 꼴이며 $|v| = |u| = n$이고, $1 \le i \le n$인 어떤 $i$에서 $v = 1^i 0^{n-i}$이며 $x$와 $u$의 처음 $i$글자가 같다는 관계를 $R(z, x)$라 하자. $1^n$은 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (7)의 $\operatorname{before}_0(z)$이고, 나머지는 $\operatorname{after}_0(z)$를 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2), (3)의 (i)로 길이 $|f(x)|$, $n$, $n$에서 잘라 견주는 것이다. $1^i$은 $v$의 끝에 이어진 $0$을 모두 지운 단어(같은 항목의 (3)의 (iv))이고, 이것이 $\varepsilon$이 아니며 글자가 모두 $1$인지를 본다. 그러므로 앞에 인용한 두 항목에 의해 $R \in \mathsf{P}$이다. $R(z, x)$이면 $|x| \le |z|$이므로 [[class-np|증명서와 NP]]의 (2)의 (iii)에 의해 $L = \{z : R(z, x)\text{인 } x\text{가 있다}\}$는 $\mathsf{NP}$에 속한다.

**(1)** 가정에 의해 $L \in \mathsf{P/poly}$이다. 다항식으로 유계인 $s$가 있어 $N$마다 $L$의 길이 $N$인 부분을 계산하는 크기 $s(N)$ 이하의 회로가 있다. [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (1)의 (i)과 (2)에 의해 $m$과 $N$은 다항식으로 유계이고, $s(N(n))$과 $n\,s(N(n)) + 2$도 그렇다. 그러므로 모든 $n \ge 1$에서 $n\,s(N(n)) + 2 \le Cn^c + C$인 $C$, $c$가 있다.

$n \ge 1$을 정하고 $E$를 길이 $N(n)$인 부분을 계산하는 크기 $s(N(n))$ 이하의 회로라 하자. $I_n$은 $y \in \{0, 1\}^{m(n)}$을 받아 $i = 1, \dots, n$에서 차례로
$$
\begin{aligned}
x_i = E(&1^n\,0\,y\,1^i\,0^{n-i} \\
&\,x_1 \cdots x_{i-1}\,1\,0^{n-i})
\end{aligned}
$$
을 구하고 $x_1 \cdots x_n$을 낸다. 상수 $0$, $1$에 게이트를 하나씩 두고 $E$를 $n$번 이으므로 [[boolean-circuit|불 회로]]의 (3)에 의해 이런 회로가 있고 크기는 $n\,s(N(n)) + 2$ 이하이다.

$y = f(x)$인 $x \in \{0, 1\}^n$이 있다고 하자. $0 \le i \le n$인 모든 $i$에서 $x_1 \cdots x_i$로 시작하고 $f$의 값이 $y$인 길이 $n$인 단어가 있음을 $i$에 대한 귀납법으로 보인다. $i = 0$이면 가정이다. $i - 1$에서 성립한다고 하자. $x_i = 1$이면 $E$가 $L$을 계산하므로 $x_1 \cdots x_{i-1}1$로 시작하는 답이 있다. $x_i = 0$이면 그런 답이 없으므로, 귀납법의 가정에서 얻은 답의 $i$번째 글자는 $0$이고 그 답은 $x_1 \cdots x_{i-1}0$으로 시작한다. $i = n$에서 $f(x_1 \cdots x_n) = y$를 얻는다.

**(2)** 이런 언어 $L$이 없다고 하자. 그러면 (1)의 $C$, $c$와 $I_n$이 있다. $I_n$은 크기가 $s(n) = Cn^c + C$ 이하인 질문 없는 공격자이고 $f_n$을 확률 $1$로 거꾸로 푼다. $n \ge 2$이면 $n^{-1} < 1$이므로 $f_n$은 $(s(n), n^{-1})$-일방향이 아니다. $s$는 다항식으로 유계이므로 $f$는 점근적으로 일방향이 아니다.

$\mathsf{P} = \mathsf{NP}$라면 $L \subseteq \{0, 1\}^*$이고 $\mathsf{NP}$에 속하는 $L$은 모두 $\mathsf{P}$에 속하고, [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]]의 (2)에 의해 $\mathsf{P/poly}$에 속한다. 그러므로 위의 $L$이 있으면 $\mathsf{P} \ne \mathsf{NP}$이다.
:::

## 예시와 반례

:::example[세 글자를 찾는 과정]
$n = 3$이고 $y$의 값을 갖는 입력이 $011$과 $010$ 둘뿐이라 합시다. 첫 물음 "$1$로 시작하는 답이 있는가"의 답은 아니다이므로 $x_1 = 0$입니다. 둘째 물음 "$01$로 시작하는 답이 있는가"의 답은 그렇다이므로 $x_2 = 1$입니다. 셋째 물음 "$011$로 시작하는 답이 있는가"의 답도 그렇다이므로 $x_3 = 1$입니다. 답이 여럿이면 이 방법은 사전순으로 가장 뒤에 오는 것을 찾습니다.
:::

:::counterexample[함숫값이 아닌 단어]
$y$가 $f_n$의 값이 아니면 모든 물음의 답이 아니다이고 $I_n$은 $0^n$을 냅니다. 이때 $f(0^n) \ne y$입니다. (1)은 $f$의 값인 단어에서만 거꾸로 푼다고 말하고, 일방향의 정의에서 공격자가 받는 것은 언제나 $f$의 값입니다.
:::

:::counterexample[출력의 길이가 1인 함수]
$x \in \{0, 1\}^*$에서 $f(x)$가 $x$의 $1$의 개수를 $2$로 나눈 나머지 한 글자라 합시다. $m(n) = 1$이고 $f \in \mathsf{FP}$입니다. $y$를 받아 $y0^{n-1}$을 내는 크기 $0$인 공격자가 언제나 거꾸로 풀므로 $f$는 점근적으로 일방향이 아닙니다. 다항 시간 함수라고 해서 모두 거꾸로 풀기 어려운 것은 아닙니다.
:::

## 확인 질문

:::check[묶은 단어에 $1^i 0^{n-i}$을 넣고 $u$를 길이 $n$으로 채운 까닭은 무엇인가요?]
$\mathsf{P/poly}$의 회로는 입력의 길이마다 하나씩 있습니다. 묶은 단어의 길이가 $i$에 따라 달라지면 $n$번의 물음에 서로 다른 회로가 필요합니다. 길이를 $3n + 1 + m(n)$으로 맞추면 회로 하나를 $n$번 쓰면 됩니다. $1^i 0^{n-i}$은 $u$의 어디까지가 정해진 앞부분인지를 알려 줍니다.
:::

:::check[(2)에서 $\mathsf{P} \ne \mathsf{NP}$라는 결론만 필요하면 더 약한 가정으로도 되나요?]
됩니다. 증명이 쓴 것은 "$C$, $c$가 무엇이든 크기 $Cn^c + C$ 이하의 회로로 언제나 거꾸로 풀 수는 없는 $n$이 있다"는 것뿐입니다. 이것은 최악의 입력에 관한 말이고, 점근적으로 일방향이라는 것보다 약합니다.
:::
