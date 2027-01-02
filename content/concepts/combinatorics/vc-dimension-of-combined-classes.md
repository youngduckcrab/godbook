---
title: 결합한 가설류의 VC 차원
title_en: VC Dimension of Combined Hypothesis Classes
aliases: [가설류의 결합, 합집합과 교집합의 VC 차원, VC dimension of Boolean combinations]
kind: theorem
field: combinatorics
msc: ["05D05", "68Q32"]
level: undergrad
summary: VC 차원이 d 이하인 가설류 k 개에서 함수를 하나씩 골라 정해진 규칙으로 합쳐 만든 가설류의 성장함수는 각 성장함수의 곱 이하이고, 그 VC 차원은 2dk log₂(3k) 보다 작다. 반공간 k 개의 교집합처럼 간단한 분류기를 이어 붙인 분류기의 VC 차원을 이것으로 어림한다.
requires: [shattering-and-growth-function, vc-dimension, finite-product-of-reals, number-of-functions, image-of-finite-set, sauer-shelah-lemma, derivative-and-monotonicity, real-power, vc-dimension-of-half-spaces, vc-dimension-examples]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.11 VC dimension, Lemma 6, p. 79"
    checked: original
    note: "이 항목의 증명이 쓰는 성장함수의 한계가 Lemma 6 이다. 결합한 가설류에 관한 진술과 상수는 이 항목에서 적고 증명한 것이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.1 The VC Dimension, 구간의 유한 합집합의 예, p. 84"
    checked: original
    note: "구간을 유한개 합친 집합의 모임은 개수를 정하지 않으므로 어떤 표시도 만들 수 있고 VC 차원이 무한하다는 예이다. 반례 '합치는 개수를 정하지 않으면'이 이것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 가설류와 성장함수는 [[shattering-and-growth-function|부서지는 집합과 성장함수]], $\operatorname{VCdim}$과 $\log_2$는 [[vc-dimension|VC 차원]]의 것이다. 유한개의 수의 곱 $a_1 \cdots a_k$는 [[finite-product-of-reals|실수의 유한 곱]]의 것이고 $\prod_{i=1}^{k} a_i$로도 쓴다.

$X$가 공집합이 아닌 집합, $k$가 자연수, $\mathcal{H}_1, \dots, \mathcal{H}_k$가 $X$ 위의 공집합이 아닌 이진 가설류이고 $\beta : \{0, 1\}^{\{1, \dots, k\}} \to \{0, 1\}$이 함수라 하자. $h_i \in \mathcal{H}_i$($1 \le i \le k$)에 대하여 $x$에서의 값이 $\beta(h_1(x), \dots, h_k(x))$인 함수를 생각하고, 이런 함수 전체의 집합을 $\beta(\mathcal{H}_1, \dots, \mathcal{H}_k)$로 쓴다.

1. (성장함수) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\operatorname{growth}_{\beta(\mathcal{H}_1, \dots, \mathcal{H}_k)}(n) \\
   &\quad \le \prod_{i=1}^{k} \operatorname{growth}_{\mathcal{H}_i}(n)
   \end{aligned}
   $$
   이다.
2. (VC 차원) $d$가 자연수이고 모든 $i$에서 $\operatorname{VCdim} \mathcal{H}_i \le d$이면
   $$
   \begin{aligned}
   &\operatorname{VCdim} \beta(\mathcal{H}_1, \dots, \mathcal{H}_k) \\
   &\quad < 2dk \log_2(3k)
   \end{aligned}
   $$
   이다.
3. (VC 차원이 $0$인 경우) 모든 $i$에서 $\operatorname{VCdim} \mathcal{H}_i = 0$이면 $\operatorname{VCdim} \beta(\mathcal{H}_1, \dots, \mathcal{H}_k) = 0$이다.
:::

:::english
Binary hypothesis classes and the growth function are as in the entry on shattered sets and the growth function, and $\operatorname{VCdim}$ and $\log_2$ are as in the entry on the VC dimension. The product $a_1 \cdots a_k$ of finitely many numbers is as in the entry on finite products of real numbers and is also written $\prod_{i=1}^{k} a_i$.

Let $X$ be a nonempty set, $k$ a natural number, $\mathcal{H}_1, \dots, \mathcal{H}_k$ nonempty binary hypothesis classes on $X$ and $\beta : \{0, 1\}^{\{1, \dots, k\}} \to \{0, 1\}$ a function. For $h_i \in \mathcal{H}_i$ ($1 \le i \le k$) consider the function with value $\beta(h_1(x), \dots, h_k(x))$ at $x$, and write $\beta(\mathcal{H}_1, \dots, \mathcal{H}_k)$ for the set of all such functions.

1. (Growth function) For every integer $n \ge 0$,
   $$
   \begin{aligned}
   &\operatorname{growth}_{\beta(\mathcal{H}_1, \dots, \mathcal{H}_k)}(n) \\
   &\quad \le \prod_{i=1}^{k} \operatorname{growth}_{\mathcal{H}_i}(n).
   \end{aligned}
   $$
2. (VC dimension) If $d$ is a natural number and $\operatorname{VCdim} \mathcal{H}_i \le d$ for all $i$, then
   $$
   \begin{aligned}
   &\operatorname{VCdim} \beta(\mathcal{H}_1, \dots, \mathcal{H}_k) \\
   &\quad < 2dk \log_2(3k).
   \end{aligned}
   $$
3. (VC dimension $0$) If $\operatorname{VCdim} \mathcal{H}_i = 0$ for all $i$, then $\operatorname{VCdim} \beta(\mathcal{H}_1, \dots, \mathcal{H}_k) = 0$.
:::

## 직관

간단한 분류기를 여러 개 써서 복잡한 분류기를 만드는 일은 흔합니다. 평면의 반공간 $k$개의 교집합은 곧은 변 $k$개 이하로 둘러싸인 볼록한 영역을 표시하고, 분류기 세 개의 다수결은 셋 가운데 둘 이상이 $1$이라고 한 점을 표시합니다. 합치는 규칙 $\beta$를 정해 놓으면 이런 분류기는 모두 $\beta(h_1, \dots, h_k)$ 꼴입니다.

점 $n$개 위에서 합친 분류기의 무늬는 $h_1, \dots, h_k$ 각각의 무늬만 알면 정해집니다. 그래서 무늬의 개수는 곱을 넘지 않습니다. 각각의 무늬가 $n$의 거듭제곱으로 눌리면 곱도 $n$의 거듭제곱으로 눌리므로, $n$이 커지면 $2^n$을 따라가지 못합니다. $2^n$이 곱의 한계를 넘어선 곳의 $n$은 부서지는 집합의 크기가 될 수 없습니다.

한계에는 $dk$에 $\log_2(3k)$가 더 곱해집니다. $d$가 커질 때는 $d$에 비례해 커지고, $k$가 커질 때는 $k$보다 조금 빠르게 커집니다.

## 증명

:::idea
점 $n$개가 부서지면 $2^n \le (en/d)^{dk}$이다. $n \ln 2 - dk \ln(en/d)$가 $n$에 관하여 증가하는 곳에서 $n = 2dk \log_2(3k)$를 넣으면 이미 양수이므로, 부서지는 점의 개수는 이 수보다 작다.
:::

:::hint
$k = 1$은 따로 보십시오. 이때 $\beta$는 네 가지뿐입니다.
:::

:::hint
$k \ge 2$에서는 $2e \log_2(3k) < 9k$만 보이면 됩니다. $3^5 < 2^8$과 $k \le 2^{k-1}$을 쓰십시오.
:::

:::proof
$\mathcal{G} = \beta(\mathcal{H}_1, \dots, \mathcal{H}_k)$라 하자. $\mathcal{H}_i$가 모두 공집합이 아니므로 $\mathcal{G}$도 공집합이 아니다.

**(1)의 증명.** $x_1, \dots, x_n \in X$라 하자. $g \in \mathcal{G}$가 $h_1, \dots, h_k$로 만든 함수이면, 무늬 $(g(x_1), \dots, g(x_n))$의 $j$번째 항은 $\beta(h_1(x_j), \dots, h_k(x_j))$이므로 $k$개의 무늬 $(h_i(x_1), \dots, h_i(x_n))$으로 정해진다. 따라서 무늬의 열 $(u_1, \dots, u_k)$($u_i \in \mathcal{H}_i[x_1, \dots, x_n]$) 전체의 집합에서 $\mathcal{G}[x_1, \dots, x_n]$으로의 전사가 있다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 앞의 집합은 원소를 $\prod_{i=1}^{k} |\mathcal{H}_i[x_1, \dots, x_n]|$개 갖고, [[image-of-finite-set|유한집합의 상]]의 4에 의해 $|\mathcal{G}[x_1, \dots, x_n]|$은 이 수 이하이다. 이 수는 성장함수의 값의 곱 이하이다.

**(3)의 증명.** VC 차원의 (5)에 의해 모든 $\mathcal{H}_i$가 원소를 하나만 가지므로 $\mathcal{G}$도 원소를 하나만 갖는다.

**(2)의 증명.** *$k = 1$인 경우.* $\beta$가 상수이면 $\mathcal{G}$는 원소가 하나이므로 VC 차원이 $0$이다. $\beta(t) = t$이면 $\mathcal{G} = \mathcal{H}_1$이고, $\beta(t) = 1 - t$이면 VC 차원의 (4)에 의해 VC 차원이 $\mathcal{H}_1$과 같다. 어느 경우에나 $\operatorname{VCdim} \mathcal{G} \le d$이다. $3 > 2$에서 $\log_2 3 > 1$이므로 $d < 2d \log_2 3$이다.

*$k \ge 2$인 경우.* $N = 2dk \log_2(3k)$라 하자. $\mathcal{G}$가 $n \ge N$인 어떤 정수 $n$에 대하여 원소를 $n$개 갖는 집합을 부순다고 하고 모순을 얻는다. 그러면 VC 차원의 (1)의 (i)과 이 항목의 (1)에 의해 $2^n \le \prod_{i=1}^{k} \operatorname{growth}_{\mathcal{H}_i}(n)$이다. $\log_2(3k) > 1$이므로 $n \ge N > d$이고, [[sauer-shelah-lemma|사우어–셸라흐 보조정리]]의 (1)과 (2)에 의해 각 인수는 $(en/d)^d$ 이하이다. 따라서 $2^n \le (en/d)^{dk}$이다. 로그를 취하면
$$
\begin{gathered}
\phi(n) \le 0, \\
\phi(t) = t \ln 2 - dk \ln\frac{et}{d} \quad (t > 0)
\end{gathered}
$$
이다.

$\phi'(t) = \ln 2 - dk/t$는 $t > dk/\ln 2$에서 양수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\phi$는 $t > dk/\ln 2$에서 순증가이다. $e < 3 \le 3k$이므로 $\ln(3k) > 1$이고
$$
N = \frac{2dk \ln(3k)}{\ln 2} > \frac{dk}{\ln 2}
$$
이다. 따라서 $\phi(N) \le \phi(n) \le 0$이다. 한편 $N \ln 2 = 2dk \ln(3k) = dk \ln(9k^2)$이고 $eN/d = 2ek \log_2(3k)$이므로
$$
\begin{aligned}
\phi(N) &= dk \ln \frac{9k^2}{2ek \log_2(3k)} \\
&= dk \ln \frac{9k}{2e \log_2(3k)}
\end{aligned}
$$
이다.

$3^5 = 243 < 256 = 2^8$이므로 $\log_2 3 < \frac{8}{5}$이다. 모든 자연수 $k$에서 $k \le 2^{k-1}$이므로($k = 1$이면 등식이고, $k \le 2^{k-1}$이면 $k + 1 \le 2k \le 2^k$이다) $\log_2 k \le k - 1$이다. [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e < 3$이므로 $k \ge 2$이면
$$
\begin{aligned}
2e \log_2(3k) &< 6\Bigl(\frac{8}{5} + k - 1\Bigr) \\
&= 6k + \frac{18}{5} < 9k
\end{aligned}
$$
이다. 마지막 부등식은 $3k \ge 6 > \frac{18}{5}$에서 나온다. 따라서 $\phi(N) > 0$이고 이것은 $\phi(N) \le 0$과 모순이다.

그러므로 $\mathcal{G}$가 부수는 집합의 원소의 개수는 모두 $N$보다 작고, VC 차원은 유한하며 $N$보다 작다.
:::

## 예시와 반례

:::example[볼록한 다각형]
평면의 반공간 전체의 VC 차원은 [[vc-dimension-of-half-spaces|반공간의 VC 차원]]의 (1)에 의해 $3$입니다. $\beta$를 모든 값이 $1$일 때만 $1$인 함수로 두면 $\beta(\mathcal{H}_1, \dots, \mathcal{H}_k)$는 반공간 $k$개의 교집합을 표시합니다. 따라서 그 VC 차원은 $6k \log_2(3k)$보다 작습니다. $k = 3$이면 $18 \log_2 9 \approx 57.06$이므로 $57$ 이하입니다.
:::

:::example[구간 두 개의 합집합]
[[vc-dimension-examples|VC 차원의 예]]의 (2)에 의해 구간의 VC 차원은 $2$입니다. 구간 두 개의 합집합을 표시하는 가설류에 (2)를 쓰면 VC 차원은 $8 \log_2 6 \approx 20.7$보다 작습니다. 참값은 $4$입니다. 점 네 개 위의 무늬에서 $1$은 많아야 두 덩어리로 나뉘므로 모든 무늬가 나타나고, 점 다섯 개에서는 $(1, 0, 1, 0, 1)$이 나타나지 않습니다. 한계는 어림일 뿐 참값과 차이가 클 수 있습니다.
:::

:::counterexample[합치는 개수를 정하지 않으면]
$k$를 정하지 않고 구간을 몇 개든 합치는 것을 허락하면 VC 차원은 $\infty$입니다. 점 $n$개 위의 어떤 무늬도, 값이 $1$인 점 하나마다 그 점만 품는 구간을 두어 만들 수 있습니다. $k$마다 VC 차원이 유한해도 $k$가 커지면 그 값이 한없이 커집니다.
:::

## 확인 질문

:::check[VC 차원이 1 이하인 가설류 세 개의 함수를 다수결로 합치면 VC 차원은 얼마 이하인가?]
$d = 1$, $k = 3$이므로 VC 차원은 $6 \log_2 9 \approx 19.02$보다 작고, 정수이므로 $19$ 이하입니다.
:::

:::check[𝓗₁ 이 점 n 개 위에 무늬 5 개, 𝓗₂ 가 같은 점들 위에 무늬 6 개를 남긴다. 두 함수의 값이 같은 곳을 1 로 표시하는 가설류는 이 점들 위에 무늬를 몇 개까지 남길 수 있는가?]
$30$개까지입니다. $\beta(s, t)$가 $s = t$일 때 $1$이고 그 밖에서 $0$인 함수이면 무늬는 $\mathcal{H}_1$의 무늬와 $\mathcal{H}_2$의 무늬의 쌍으로 정해집니다. 같은 무늬가 여러 쌍에서 나올 수 있으므로 $30$보다 작을 수도 있습니다.
:::
