---
title: VC 차원
title_en: VC Dimension
aliases: [밥닉–체르보넨키스 차원, VC dimension, Vapnik–Chervonenkis dimension]
kind: definition
field: combinatorics
msc: ["05D05", "68Q32"]
level: undergrad
summary: 공집합이 아닌 이진 가설류가 부수는 집합의 크기 가운데 가장 큰 것을 VC 차원이라 하고, 가장 큰 것이 없으면 ∞ 로 둔다. 유한한 가설류의 VC 차원은 원소의 개수의 밑이 2 인 로그 이하이고, 가설류를 키우면 줄어들지 않으며, 0 인 것은 함수가 하나뿐일 때이다.
requires: [shattering-and-growth-function, natural-logarithm, number-of-elements-is-unique, well-ordering-principle, laws-of-logarithm, subset-of-finite-set]
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.11 VC dimension, Definition 11, p. 76; VC 차원을 정하는 방법에 관한 설명, p. 77"
    checked: original
    note: "Definition 11 은 VC 차원을 s(H, n) = 2ⁿ 인 n 의 상한으로 정한다. 공집합의 경우는 말하지 않는다. VC 차원이 d 라는 것을 보이려면 부서지는 점 d 개를 찾고 어느 점 d + 1 개도 부서지지 않음을 보이면 된다는 설명이 p. 77 에 있다((1)의 (iii))."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.1 The VC Dimension, Definition 4, p. 82; 위와 아래의 한계에 관한 설명, pp. 82–83; Theorem 7 과 증명, p. 85; 9.1, Lemma 1 과 증명, pp. 90–91"
    checked: original
    note: "Definition 4 는 부서지는 가장 큰 집합의 크기로 정하고, 얼마든지 큰 집합이 부서지면 ∞ 로 둔다. Theorem 7 이 (2)의 첫째 부등식이고 증명도 같다. Lemma 1 은 정해진 개념과의 차이로 바꾼 모임의 VC 차원이 같다는 것을 부분집합의 말로 증명한다((4)). 아래쪽 한계에는 부서지는 집합 하나면 되고 위쪽 한계에는 크기가 d + 1 인 모든 집합을 보아야 한다는 설명(pp. 82–83)은 (1)의 (iii)과 둘째 확인 질문의 내용이다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Finset.vcDim, vcDim_mono, Shatters.card_le_vcDim, Shatter.lean:186–190"
    checked: original
    note: "유한집합들의 유한한 모임에 대하여 부서지는 집합의 크기의 상한으로 정하며, 빈 모임의 값은 0 이 된다. 이 항목은 공집합의 VC 차원을 정하지 않는다. vcDim_mono 가 (3)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 가설류, 부서지는 집합, 성장함수 $\operatorname{growth}_{\mathcal{H}}$는 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 것이다. 양수 $t$에 대하여 $\log_2 t = \ln t / \ln 2$이고 $\ln$은 [[natural-logarithm|자연로그]]이다. 원소의 개수는 [[number-of-elements-is-unique]]의 것이다.

**VC 차원.** $X$가 공집합이 아닌 집합이고 $\mathcal{H}$가 $X$ 위의 공집합이 아닌 이진 가설류라 하자. $\mathcal{H}$가 부수는 $X$의 유한 부분집합의 원소의 개수 전체의 집합을 $N$이라 하자. $\mathcal{H}$가 $\emptyset$을 부수므로 $0 \in N$이다. $N$에 최대 원소가 있으면 그것을, 없으면 $\infty$를 $\mathcal{H}$의 **VC 차원**(VC dimension)이라 하고 $\operatorname{VCdim} \mathcal{H}$로 쓴다. 모든 정수 $n$에 대하여 $n < \infty$로 약속한다. $\mathcal{H} = \emptyset$이면 VC 차원을 정하지 않는다.

$\mathcal{B}$가 $\{1, -1\}^X$의 공집합이 아닌 부분집합이면 $\operatorname{VCdim} \mathcal{B}$는 값 $1$, $-1$을 $1$, $0$으로 바꾼 이진 가설류 $\mathcal{B}^{01}$의 VC 차원을 뜻한다.

다음이 성립한다. $\mathcal{G}$, $\mathcal{H}$는 $X$ 위의 공집합이 아닌 이진 가설류이고 $n$은 $0$ 이상인 정수이다.

1. (성장함수로 읽기)
   - (i) $\operatorname{VCdim} \mathcal{H} \ge n$, $\mathcal{H}$가 원소를 $n$개 갖는 어떤 집합을 부순다, $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$의 세 조건은 서로 같다.
   - (ii) $\operatorname{VCdim} \mathcal{H} = \infty$인 것은 정확히 $0$ 이상인 모든 정수 $n$에서 $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$일 때이다.
   - (iii) $\operatorname{VCdim} \mathcal{H} = n$인 것은 정확히 $\mathcal{H}$가 원소를 $n$개 갖는 어떤 집합을 부수고 원소를 $n + 1$개 갖는 집합은 하나도 부수지 않을 때이다.
2. (유한한 경우) $\mathcal{H}$가 유한집합이면 $\operatorname{VCdim} \mathcal{H} \le \log_2 |\mathcal{H}|$이고, 따라서 VC 차원은 유한하다. $X$가 유한집합이면 $\operatorname{VCdim} \mathcal{H} \le |X|$이고, 등호가 성립하는 것은 정확히 $\mathcal{H} = \{0, 1\}^X$일 때이다.
3. (포함) $\mathcal{G} \subseteq \mathcal{H}$이면 $\operatorname{VCdim} \mathcal{G} \le \operatorname{VCdim} \mathcal{H}$이다.
4. (정해진 함수와 견주기) $g : X \to \{0, 1\}$이 함수이면 $\{|h - g| : h \in \mathcal{H}\}$의 VC 차원은 $\operatorname{VCdim} \mathcal{H}$와 같다. 특히 모든 $h \in \mathcal{H}$를 $1 - h$로 바꾸어도 VC 차원은 같다.
5. (VC 차원이 $0$인 경우) $\operatorname{VCdim} \mathcal{H} = 0$인 것은 정확히 $|\mathcal{H}| = 1$일 때이다.
:::

:::english
Binary hypothesis classes, shattered sets and the growth function $\operatorname{growth}_{\mathcal{H}}$ are as in the entry on shattered sets and the growth function. For positive $t$ put $\log_2 t = \ln t / \ln 2$, where $\ln$ is the natural logarithm. The number of elements is as in the entry on its uniqueness.

**VC dimension.** Let $X$ be a nonempty set and $\mathcal{H}$ a nonempty binary hypothesis class on $X$. Let $N$ be the set of all numbers of elements of finite subsets of $X$ shattered by $\mathcal{H}$. Since $\mathcal{H}$ shatters $\emptyset$, we have $0 \in N$. The greatest element of $N$ if there is one, and $\infty$ otherwise, is called the **VC dimension** of $\mathcal{H}$ and is written $\operatorname{VCdim} \mathcal{H}$. We agree that $n < \infty$ for every integer $n$. The VC dimension is not defined for $\mathcal{H} = \emptyset$.

If $\mathcal{B}$ is a nonempty subset of $\{1, -1\}^X$, then $\operatorname{VCdim} \mathcal{B}$ means the VC dimension of the binary hypothesis class $\mathcal{B}^{01}$ obtained by replacing the values $1$, $-1$ by $1$, $0$.

The following hold. Here $\mathcal{G}$ and $\mathcal{H}$ are nonempty binary hypothesis classes on $X$ and $n$ is an integer with $n \ge 0$.

1. (In terms of the growth function)
   - (i) The three conditions $\operatorname{VCdim} \mathcal{H} \ge n$, $\mathcal{H}$ shatters some set with $n$ elements, and $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$ are equivalent.
   - (ii) $\operatorname{VCdim} \mathcal{H} = \infty$ if and only if $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$ for every integer $n \ge 0$.
   - (iii) $\operatorname{VCdim} \mathcal{H} = n$ if and only if $\mathcal{H}$ shatters some set with $n$ elements and no set with $n + 1$ elements.
2. (Finite cases) If $\mathcal{H}$ is finite, then $\operatorname{VCdim} \mathcal{H} \le \log_2 |\mathcal{H}|$, so the VC dimension is finite. If $X$ is finite, then $\operatorname{VCdim} \mathcal{H} \le |X|$, with equality if and only if $\mathcal{H} = \{0, 1\}^X$.
3. (Inclusion) If $\mathcal{G} \subseteq \mathcal{H}$, then $\operatorname{VCdim} \mathcal{G} \le \operatorname{VCdim} \mathcal{H}$.
4. (Comparison with a fixed function) If $g : X \to \{0, 1\}$ is a function, then $\{|h - g| : h \in \mathcal{H}\}$ has the same VC dimension as $\mathcal{H}$. In particular the VC dimension does not change if every $h \in \mathcal{H}$ is replaced by $1 - h$.
5. (VC dimension $0$) $\operatorname{VCdim} \mathcal{H} = 0$ if and only if $|\mathcal{H}| = 1$.
:::

## 직관

VC 차원은 가설류가 아무 표시나 다 맞출 수 있는 점의 개수가 어디까지인지를 나타냅니다. VC 차원이 $d$이면 어떤 점 $d$개에서는 $0$과 $1$을 마음대로 적어 놓아도 그대로 맞추는 함수가 가설류 안에 있습니다. 점이 $d + 1$개가 되면 어떻게 골라도 맞출 수 없는 표시가 하나는 생깁니다.

함수의 개수와 견주어 보면 뜻이 더 분명합니다. 점 $d$개에서 $2^d$가지 표시를 모두 맞추려면 함수가 적어도 $2^d$개 있어야 합니다. 그래서 유한한 가설류의 VC 차원은 원소의 개수의 로그를 넘지 않습니다. 거꾸로 함수가 많다고 VC 차원이 큰 것은 아닙니다. 무한히 많은 함수의 모임도 VC 차원이 $1$일 수 있습니다.

정의의 두 방향은 성질이 다릅니다. VC 차원이 $d$ 이상임을 보이려면 부서지는 집합을 하나만 찾으면 됩니다. $d$ 이하임을 보이려면 점 $d + 1$개의 집합을 모두 살펴야 합니다. 대개는 점들의 위치에서 나타날 수 없는 표시를 하나 찾아내는 방법을 씁니다.

## 증명

:::idea
부서지는 집합의 부분집합은 부서지므로, 부서지는 집합의 크기는 $0$부터 VC 차원까지 빠짐없이 나타난다. 나머지는 성장함수의 성질을 옮긴 것이다.
:::

:::hint
(5)에서 함수가 둘이면 두 함수의 값이 다른 점이 있습니다. 그 점 하나로 된 집합을 보십시오.
:::

:::proof
[[shattering-and-growth-function|부서지는 집합과 성장함수]]의 진술을 번호로 인용한다. 그 항목의 (4)의 (ii)에 의해 $\mathcal{H} \ne \emptyset$이면 $\mathcal{H}$는 $\emptyset$을 부수므로 $0 \in N$이다. $N$이 위로 유계이면 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소가 있다.

**(1)의 증명.** (i) 뒤의 두 조건이 같다는 것은 그 항목의 (3)이다. 원소를 $n$개 갖는 집합이 부서지면 $n \in N$이므로 $\operatorname{VCdim} \mathcal{H} \ge n$이다. 거꾸로 $\operatorname{VCdim} \mathcal{H} \ge n$이라 하자. 값이 유한하면 그것이 $N$의 원소이고, $\infty$이면 $N$은 최대 원소가 없으므로 위로 유계가 아니다. 어느 쪽이든 $n \le m$인 $m \in N$이 있다. 원소를 $m$개 갖는 부서지는 집합 $D$의 원소를 $n$개 골라 모은 부분집합은 그 항목의 (4)의 (i)에 의해 부서진다.

(ii) $\operatorname{VCdim} \mathcal{H} = \infty$인 것은 모든 $n$에서 $\operatorname{VCdim} \mathcal{H} \ge n$인 것과 같으므로 (i)에서 나온다. (iii) $\operatorname{VCdim} \mathcal{H} = n$인 것은 $\operatorname{VCdim} \mathcal{H} \ge n$이고 $\operatorname{VCdim} \mathcal{H} \ge n + 1$이 아닌 것과 같으므로 (i)에서 나온다.

**(2)의 증명.** $\mathcal{H}$가 유한집합이고 원소를 $n$개 갖는 집합을 부수면, 그 항목의 (2)와 (3)에 의해 $2^n = \operatorname{growth}_{\mathcal{H}}(n) \le |\mathcal{H}|$이다. 자연로그의 (3)에 의해 $\ln$이 순증가이고 [[laws-of-logarithm|로그의 법칙]]의 거듭제곱의 로그에 의해 $\ln(2^n) = n \ln 2$이므로 $n \le \log_2 |\mathcal{H}|$이다. 따라서 $N$은 위로 유계이고 그 최대 원소도 이 부등식을 만족한다.

$X$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $N$의 원소는 $|X|$ 이하이다. 같은 항목의 2에 의해 원소를 $|X|$개 갖는 부분집합은 $X$뿐이므로, 등호는 $\mathcal{H}$가 $X$를 부순다는 것, 곧 $\mathcal{H} = \mathcal{H}|_X = \{0, 1\}^X$라는 것과 같다.

**(3)의 증명.** 그 항목의 (4)의 (iii)에 의해 $\mathcal{G}$가 부수는 집합은 $\mathcal{H}$도 부순다. 따라서 (1)의 (i)에 의해 $\operatorname{VCdim} \mathcal{G} \ge n$이면 $\operatorname{VCdim} \mathcal{H} \ge n$이다.

**(4)의 증명.** 그 항목의 (7)의 (i)에 의해 두 가설류는 같은 집합들을 부순다. 모든 점에서 값이 $1$인 $g$를 쓰면 $|h - g| = 1 - h$이다.

**(5)의 증명.** $\mathcal{H}$가 함수 하나로 이루어지면 (2)에 의해 $\operatorname{VCdim} \mathcal{H} \le \log_2 1 = 0$이다. $\mathcal{H}$가 서로 다른 두 함수 $g$, $h$를 원소로 가지면 $g(x) \ne h(x)$인 $x \in X$가 있다. 두 값은 $0$과 $1$이므로 그 항목의 (4)의 (ii)에 의해 $\mathcal{H}$는 $\{x\}$를 부수고 $\operatorname{VCdim} \mathcal{H} \ge 1$이다.
:::

## 예시와 반례

:::example[함수가 셋인 가설류]
$X = \{1, 2, 3\}$이고 $\mathcal{H}$가 꼭 한 점에서만 값이 $1$인 함수 세 개의 집합이라 합시다. 점 하나 위에서는 $0$과 $1$이 모두 나오므로 VC 차원은 $1$ 이상입니다. 점 두 개 위에서는 무늬 $(1, 1)$이 나오지 않으므로 VC 차원은 $1$입니다. (2)의 한계는 $\log_2 3 \approx 1.58$이고, VC 차원이 정수이므로 이 경우 한계로도 $1$ 이하임을 알 수 있습니다.
:::

:::example[로그 한계에서 등호가 성립하는 경우]
$X = \{1, \dots, d\}$이고 $\mathcal{H} = \{0, 1\}^X$이면 $|\mathcal{H}| = 2^d$이고 VC 차원은 $d$입니다. (2)의 두 부등식이 모두 등식이 됩니다.
:::

:::counterexample[함수가 무한히 많아도 VC 차원은 1 일 수 있다]
실수 $a$마다 $x = a$에서만 값이 $1$인 함수를 생각하고, 이런 함수 전체를 $\mathbb{R}$ 위의 가설류 $\mathcal{H}$라 합시다. $\mathcal{H}$는 무한집합입니다. 그러나 서로 다른 두 점에서 함께 $1$이 되는 함수가 없으므로 원소가 두 개인 집합은 부서지지 않습니다. 점 하나는 부서지므로 VC 차원은 $1$입니다. (2)의 로그 한계는 유한한 가설류에만 쓸 수 있고, 무한한 가설류의 VC 차원이 크다고 말해 주지 않습니다.
:::

## 확인 질문

:::check[𝓗 가 함수 다섯 개로 이루어지면 VC 차원은 얼마까지 가능한가?]
$2$까지입니다. $\log_2 5 < 3$이므로 VC 차원은 $2$ 이하이고, $X = \{1, 2, 3\}$에서 $h(3) = 0$인 함수 네 개에 모든 점에서 값이 $1$인 함수를 더하면 다섯 개이고 $\{1, 2\}$를 부숩니다. 함수가 둘 이상이므로 (5)에 의해 $0$은 될 수 없습니다.
:::

:::check[원소가 세 개인 어떤 집합이 부서지지 않는 것을 확인했다. VC 차원이 2 이하라고 말할 수 있는가?]
말할 수 없습니다. 원소가 세 개인 집합이 하나도 부서지지 않아야 합니다. $X = \{1, 2, 3, 4\}$에서 $h(4) = 0$인 함수 여덟 개의 집합은 $\{1, 2, 4\}$를 부수지 않지만 $\{1, 2, 3\}$을 부수므로 VC 차원은 $3$입니다.
:::
