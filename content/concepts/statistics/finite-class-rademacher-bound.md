---
title: 유한집합의 라데마허 복잡도
title_en: Rademacher Complexity of Finite Sets
aliases: [마사르의 유한 보조정리, 마사르 보조정리, Massart's finite lemma, Massart lemma, finite class lemma]
kind: theorem
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "점이 유한 개인 집합의 라데마허 복잡도는 점의 개수의 로그의 제곱근으로 눌린다. 따라서 함수류의 복잡도는 함수의 개수가 아니라 표본 위에 나타나는 값의 무늬의 개수로 눌리고, 0–1 손실에서는 성장함수로 눌린다."
requires: [rademacher-complexity, norm-in-inner-product-space, natural-logarithm, shattering-and-growth-function, convexity-by-derivatives, jensen-inequality-for-expectation, sums-of-random-signs, expectation-of-product-of-independent, tail-bound-for-random-signs]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.9절 Finite hypothesis classes, Lemma 5 (Massart's finite lemma), 식 (226)–(234), p. 72–73; 3.10절 Shattering coefficient, p. 74–76"
    checked: original
    note: "(1)에서 노름의 한계 r 를 M√n 으로 둔 것이 식 (227)이고, (2)의 (i)은 함숫값의 절댓값이 M 이하인 경우이다. 지수를 취해 최댓값을 합으로 누르는 길은 식 (228)–(234)와 같다. 출처는 함수마다 값의 제곱의 평균의 한계 M² 을 쓰고, 이 항목은 집합의 점의 노름의 한계로 쓴다. 함수의 개수를 성장함수로 바꾸는 (3)의 꼴은 3.10절의 식 (240)에 해당한다."
  - ref: ma-machine-learning-theory-notes
    loc: "5.2.2절, Lemma 5.8 (Massart's lemma), 식 (5.26)–(5.29), p. 52; 4.7절 VC dimension and its limitations, 식 (4.157)–(4.162), p. 45–46"
    checked: original
    note: "Lemma 5.8 은 반지름이 M√n 인 공에 드는 유한집합에서 (1)을 적고, 증명은 집중 부등식과 합집합의 어림을 쓴다는 윤곽만 적는다. 4.7절은 0–1 손실의 복잡도가 표본 위의 부호열의 집합의 복잡도의 반이라는 것과 그 집합의 크기의 로그로 눌린다는 것을 적으며, (3)과 같은 생각이다."
  - ref: rigollet-hutter-high-dimensional-statistics
    loc: "1.4절 Maximal inequalities, Theorem 1.14, p. 25–26"
    checked: original
    note: "분산 대용값이 σ² 인 준가우스 확률변수 N 개의 최댓값의 기댓값이 σ√(2 ln N) 이하라는 정리이고, 지수를 취해 최댓값을 합으로 누르는 증명이 같다. (1)은 부호를 붙인 합에서 이 부등식을 직접 보인 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
라데마허 복잡도 $\mathfrak{R}(A)$, $F(u)$, $\mathfrak{R}_u(F)$는 [[rademacher-complexity|라데마허 복잡도]]의 것이고, $\mathbb{R}^n$의 노름 $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 성장함수 $\operatorname{growth}$는 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 것이다. $n$은 자연수이다.

1. (유한집합) $A \subseteq \mathbb{R}^n$이 공집합이 아닌 유한집합이고 모든 $a \in A$에서 $\lVert a \rVert \le r$이면
   $$
   \mathfrak{R}(A) \le \frac{r\sqrt{2\ln|A|}}{n}
   $$
   이다.
2. (함수류) $U$가 집합, $F$가 $U$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합, $u = (u_1, \dots, u_n) \in U^n$이고 $F(u)$가 원소를 $N$개 갖는 유한집합이라 하자.
   - (i) 모든 $f \in F$와 $i$에서 $|f(u_i)| \le M$이면 $\mathfrak{R}_u(F) \le M\sqrt{\dfrac{2\ln N}{n}}$이다.
   - (ii) $a \le b$이고 모든 $f \in F$와 $i$에서 $a \le f(u_i) \le b$이면 $\mathfrak{R}_u(F) \le \dfrac{b - a}{2}\sqrt{\dfrac{2\ln N}{n}}$이다.
3. (0–1 손실) $X$가 공집합이 아닌 집합이고 $\mathcal{H} \subseteq \{0, 1\}^X$가 공집합이 아니라 하자. $h \in \mathcal{H}$에 대하여 $\ell_h : X \times \{0, 1\} \to \mathbb{R}$를 $h(x) \ne y$이면 $\ell_h(x, y) = 1$, $h(x) = y$이면 $\ell_h(x, y) = 0$으로 정한다. 모든 $s \in (X \times \{0, 1\})^n$에서
   $$
   \begin{aligned}
   &\mathfrak{R}_s(\{\ell_h : h \in \mathcal{H}\}) \\
   &\quad \le \frac12\sqrt{\frac{2\ln\operatorname{growth}_{\mathcal{H}}(n)}{n}}
   \end{aligned}
   $$
   이다.
:::

:::english
The Rademacher complexity $\mathfrak{R}(A)$, $F(u)$ and $\mathfrak{R}_u(F)$ are as in the definition of Rademacher complexity; $\lVert \cdot \rVert$ is the norm of $\mathbb{R}^n$, $\ln$ the natural logarithm, and $\operatorname{growth}$ the growth function. Let $n$ be a natural number.

1. (Finite sets) If $A \subseteq \mathbb{R}^n$ is a nonempty finite set and $\lVert a \rVert \le r$ for all $a \in A$, then
   $$
   \mathfrak{R}(A) \le \frac{r\sqrt{2\ln|A|}}{n} .
   $$
2. (Classes of functions) Let $U$ be a set, $F$ a nonempty set of functions from $U$ to $\mathbb{R}$, $u = (u_1, \dots, u_n) \in U^n$, and let $F(u)$ be a finite set with $N$ elements.
   - (i) If $|f(u_i)| \le M$ for all $f \in F$ and $i$, then $\mathfrak{R}_u(F) \le M\sqrt{\dfrac{2\ln N}{n}}$.
   - (ii) If $a \le b$ and $a \le f(u_i) \le b$ for all $f \in F$ and $i$, then $\mathfrak{R}_u(F) \le \dfrac{b - a}{2}\sqrt{\dfrac{2\ln N}{n}}$.
3. (0–1 loss) Let $X$ be a nonempty set and let $\mathcal{H} \subseteq \{0, 1\}^X$ be nonempty. For $h \in \mathcal{H}$ define $\ell_h : X \times \{0, 1\} \to \mathbb{R}$ by $\ell_h(x, y) = 1$ if $h(x) \ne y$ and $\ell_h(x, y) = 0$ if $h(x) = y$. For every $s \in (X \times \{0, 1\})^n$
   $$
   \begin{aligned}
   &\mathfrak{R}_s(\{\ell_h : h \in \mathcal{H}\}) \\
   &\quad \le \frac12\sqrt{\frac{2\ln\operatorname{growth}_{\mathcal{H}}(n)}{n}} .
   \end{aligned}
   $$
:::

## 직관

복권을 한 장 사면 당첨될 가망이 거의 없지만 백만 장을 사면 그 가운데 가장 좋은 것은 꽤 좋습니다. 그래도 가장 좋은 것이 백만 배 좋아지지는 않습니다. 아주 좋은 결과는 드물기 때문입니다. 공정한 부호의 합이 평균에서 멀리 벗어날 확률은 거리의 제곱에 대해 지수적으로 작아지므로, 후보를 $N$개로 늘려도 가장 큰 값은 $\sqrt{\ln N}$ 정도로만 커집니다. (1)이 그 말입니다.

(2)에서 눈여겨볼 것은 $N$이 함수의 개수가 아니라는 점입니다. 함수가 무한히 많아도 표본의 $n$개의 점 위에서 값이 같은 함수들은 같은 벡터를 줍니다. 그래서 세어야 할 것은 표본 위에 나타나는 서로 다른 벡터의 개수뿐입니다. 라벨을 $0$과 $1$로 붙이는 가설류에서는 그 개수가 성장함수로 눌립니다.

## 증명

:::idea
최댓값의 평균을 바로 다루지 않고 지수함수를 씌운다. 지수를 씌운 최댓값은 지수들의 합 이하이고, 점 하나의 지수의 평균은 부호가 독립이라는 것에서 곱으로 갈라진다.
:::

:::hint
$\lambda > 0$일 때 $\exp$는 볼록이므로 평균의 $\exp$는 $\exp$의 평균 이하이다.
:::

:::hint
점 $a$ 하나에 대하여 $\exp(\lambda\langle \sigma, a \rangle)$를 모든 부호에서 평균하면 $i$번째 인수가 $\tfrac12(\exp(\lambda a_i) + \exp(-\lambda a_i))$인 곱이 된다.
:::

:::hint
마지막에 남는 $\lambda$의 식을 가장 작게 하는 $\lambda$를 고른다.
:::

:::proof
**(1)** $|A| = 1$이면 [[rademacher-complexity|라데마허 복잡도]]의 (1)의 (ii)에 의해 왼쪽이 $0$이고, 오른쪽도 $\ln 1 = 0$이므로 $0$이다. $|A| \ge 2$이면 $0$이 아닌 점이 $A$에 있으므로 $r > 0$이다.

$\lambda > 0$이라 하자. $\{-1, 1\}$ 위의 균등 확률공간 $n$개의 곱 확률공간은 $\{-1, 1\}^n$의 점마다 확률이 $2^{-n}$인 공간이고, 그 위의 기댓값을 $\mathbb{E}$로 쓴다. $\sigma$에서의 값이 $\max_{a \in A} \langle \sigma, a \rangle$인 확률변수를 $M_A$라 하면 $\mathbb{E}(M_A) = n\,\mathfrak{R}(A)$이다. $x$에서의 값이 $\exp(\lambda x)$인 함수는 도함수 $\lambda\exp(\lambda x)$가 증가하므로 볼록이고([[convexity-by-derivatives|도함수로 보는 볼록]]의 (2)), [[jensen-inequality-for-expectation|기댓값의 옌센 부등식]]의 (3)에 의해
$$
\begin{aligned}
&\exp(\lambda n\,\mathfrak{R}(A)) \\
&\quad \le \mathbb{E}(\exp(\lambda M_A)) \\
&\quad \le \sum_{a \in A} \mathbb{E}(\exp(\lambda\langle \sigma, a \rangle))
\end{aligned}
$$
이다. 둘째 부등식은 $\exp(\lambda M_A(\sigma))$가 $\exp(\lambda\langle \sigma, a \rangle)$ 가운데 하나이고 나머지가 양수라는 것에서 나온다.

$a \in A$를 정하자. 좌표 함수 $\sigma_1, \dots, \sigma_n$은 서로 독립이고 $1$과 $-1$을 $\tfrac12$의 확률로 값으로 갖는다([[sums-of-random-signs|공정한 부호의 합]]의 (5)). $\exp(\lambda\langle \sigma, a \rangle)$는 $\exp(\lambda a_i\sigma_i)$들의 곱이므로 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (3)에 의해 그 기댓값은 $i$번째 인수가 $\tfrac12(\exp(\lambda a_i) + \exp(-\lambda a_i))$인 곱이다. [[tail-bound-for-random-signs|공정한 부호의 합의 꼬리 어림]]의 (1)에 의해 이 인수는 $\exp(\lambda^2a_i^2/2)$ 이하이므로
$$
\begin{aligned}
&\mathbb{E}(\exp(\lambda\langle \sigma, a \rangle)) \\
&\quad \le \exp\Bigl(\frac{\lambda^2\lVert a \rVert^2}{2}\Bigr) \le \exp\Bigl(\frac{\lambda^2r^2}{2}\Bigr)
\end{aligned}
$$
이다. 따라서 $\exp(\lambda n\,\mathfrak{R}(A)) \le |A|\exp(\lambda^2r^2/2)$이고, 로그를 취해 $\lambda$로 나누면
$$
n\,\mathfrak{R}(A) \le \frac{\ln|A|}{\lambda} + \frac{\lambda r^2}{2}
$$
이다. $|A| \ge 2$이므로 $\lambda = \sqrt{2\ln|A|}/r$는 양수이고, 이때 오른쪽의 두 항은 모두 $\tfrac{r}{2}\sqrt{2\ln|A|}$이다.

**(2)** (i) $F(u)$의 점의 노름은 $M\sqrt{n}$ 이하이므로 (1)에서 $r = M\sqrt{n}$으로 둔다. (ii) 모든 성분이 $\tfrac{a + b}{2}$인 벡터를 $v$라 하자. $\{w - v : w \in F(u)\}$는 원소가 $N$개이고 그 점의 성분의 절댓값은 $\tfrac{b - a}{2}$ 이하이다. 라데마허 복잡도의 (3)에 의해 이 집합의 복잡도는 $\mathfrak{R}_u(F)$와 같으므로, (i)에서처럼 (1)을 $r = \tfrac{b - a}{2}\sqrt{n}$으로 쓴다.

**(3)** $F = \{\ell_h : h \in \mathcal{H}\}$라 하면 $F(s)$의 원소의 개수는 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (7)의 (ii)에 의해 $\operatorname{growth}_{\mathcal{H}}(n)$ 이하이다. (2)의 (ii)에서 $a = 0$, $b = 1$로 두고 $\ln$이 증가한다는 것을 쓴다.
:::

## 예시와 반례

:::example[정육면체의 꼭짓점]
$A = \{-1, 1\}^n$이면 모든 부호에 정확히 맞는 점이 있으므로 $\mathfrak{R}(A) = 1$입니다. (1)의 오른쪽은 $r = \sqrt{n}$, $|A| = 2^n$이므로 $\sqrt{2\ln 2}$이고 약 $1.18$입니다. 이 예에서는 $n$이 무엇이든 한계가 참값의 $1.2$배를 넘지 않습니다.
:::

:::example[두 점]
$A$가 모든 성분이 $1$인 점과 모든 성분이 $-1$인 점 둘로 되어 있으면 $\mathfrak{R}(A)$는 $|\sigma_1 + \cdots + \sigma_n|/n$의 평균입니다. (1)은 이것이 $\sqrt{2\ln 2}/\sqrt{n}$ 이하라고 말합니다. $n = 2$이면 참값은 $\tfrac12$이고 한계는 약 $0.83$입니다. $n$이 커지면 참값도 한계도 $1/\sqrt{n}$의 꼴로 줄어듭니다.
:::

:::counterexample[복잡도가 작다고 점이 적은 것은 아니다]
위의 두 점을 잇는 선분은 무한집합이라 (1)을 바로 쓸 수 없습니다. 그러나 [[rademacher-complexity|라데마허 복잡도]]의 (4)에 의해 선분의 복잡도는 두 끝점의 복잡도와 같으므로 여전히 $\sqrt{2\ln 2}/\sqrt{n}$ 이하입니다. (1)은 점을 세어 얻는 어림일 뿐이고, 점이 무한히 많아도 복잡도는 작을 수 있습니다.
:::

## 확인 질문

:::check[(1)의 한계에서 점의 개수를 제곱하면 오른쪽은 몇 배가 되는가?]
$\ln|A|^2 = 2\ln|A|$이므로 $\sqrt2$배가 됩니다. 점이 백 개에서 만 개로 늘어도 한계는 $1.42$배가 안 됩니다.
:::

:::check[$\operatorname{growth}_{\mathcal{H}}(n) = 2^n$이면 (3)은 무엇을 말하는가?]
오른쪽이 $\tfrac12\sqrt{2\ln 2}$이고 약 $0.59$입니다. 값이 $[0, 1]$에 드는 함수류의 경험 라데마허 복잡도는 언제나 $\tfrac12$ 이하이므로 새로 알려 주는 것이 없습니다. (3)이 쓸모 있는 것은 성장함수가 $2^n$보다 훨씬 작을 때입니다.
:::
