---
title: 반공간의 VC 차원
title_en: VC Dimension of Half-Spaces
aliases: [선형분류기의 VC 차원, 공의 VC 차원, VC dimension of linear classifiers, VC dimension of balls]
kind: theorem
field: combinatorics
msc: ["05D05", "68Q32", "52A35"]
level: undergrad
summary: d 차원 공간의 반공간 전체의 VC 차원은 d + 1 이고, 경계가 원점을 지나는 것만 모으면 d 이다. 차수가 r 이하인 다항식이 0 이상인 곳을 표시하는 가설류의 VC 차원은 C(d + r, r) 이고, 닫힌 공 전체의 VC 차원은 d + 1 이다. 반공간의 위쪽 한계는 라돈의 정리로도 증명한다.
requires: [vc-dimension, shattering-and-growth-function, vc-dimension-of-function-spaces, standard-inner-product, norm-in-inner-product-space, standard-basis, binomial-coefficient, number-of-multisets, coefficients-of-polynomial-function, radon-theorem]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.11 VC dimension, Example 6, pp. 78–79"
    checked: original
    note: "Example 6 은 경계가 원점을 지나는 반공간의 VC 차원이 d 라는 것이다((2)). 위쪽 한계는 앞의 정리에서, 아래쪽 한계는 표준기저의 벡터에 표시대로 w 의 성분을 1 과 −1 로 두어 얻으며 이 항목의 증명도 같다. (1)의 아래쪽 한계는 원점을 더한 꼴로 이 항목에서 적은 것이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.1 The VC Dimension, 분리 초평면의 예, p. 84"
    checked: original
    note: "평면의 반공간의 VC 차원이 3 이라는 것을, 점 세 개의 표시를 그림으로 말하고 점 네 개를 볼록한 위치인 경우와 한 점이 삼각형 안에 있는 경우로 나누어 설명한다. n 차원에서는 n + 1 이라고 적는다((1)). 이 두 경우가 평면에서의 라돈의 정리의 두 갈래이다. 부서지는 세 점은 한 직선 위에 있지 않은 것으로 잡으며, 반례 '점의 자리를 잘못 고르면 부서지지 않는다'는 한 직선 위에 있는 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\operatorname{VCdim}$은 [[vc-dimension|VC 차원]], 부서지는 집합은 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 것이고, 실함수 $f$가 $0$ 이상인 곳에서 $1$, 음수인 곳에서 $0$인 함수 $\operatorname{pos} f$는 [[vc-dimension-of-function-spaces|함수공간이 정하는 분류기의 VC 차원]]의 것이다. $d$는 자연수이고, $\mathbb{R}^d$의 내적 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 내적이 정하는 [[norm-in-inner-product-space|노름]], $e_1, \dots, e_d$는 [[standard-basis|표준기저]]이다. 이항계수 $C(n, i)$는 [[binomial-coefficient|이항계수]]의 것이다.

1. (반공간) $w \in \mathbb{R}^d$와 $b \in \mathbb{R}$에 대하여 $x$에서의 값이 $\langle w, x \rangle + b$인 함수를 $f_{w,b}$라 하자. 그러면
   $$
   \begin{aligned}
   &\operatorname{VCdim} \{\operatorname{pos} f_{w,b} : w \in \mathbb{R}^d,\ b \in \mathbb{R}\} \\
   &\quad = d + 1
   \end{aligned}
   $$
   이다. $w \ne 0_{\mathbb{R}^d}$인 것만 모아도 같다. $\{0_{\mathbb{R}^d}, e_1, \dots, e_d\}$는 두 가설류가 모두 부순다.
2. (경계가 원점을 지나는 반공간) $\operatorname{VCdim} \{\operatorname{pos} f_{w,0} : w \in \mathbb{R}^d\} = d$이다. $w \ne 0_{\mathbb{R}^d}$인 것만 모아도 같다. $\{e_1, \dots, e_d\}$는 두 가설류가 모두 부순다.
3. (다항식) $r$이 $0$ 이상인 정수이고, $A_{d,r}$이 $0$ 이상인 정수의 길이 $d$인 열 $\alpha = (\alpha_1, \dots, \alpha_d)$ 가운데 $\alpha_1 + \cdots + \alpha_d \le r$인 것 전체의 집합이라 하자. $E_{d,r}$은 $\alpha \in A_{d,r}$마다 실수 $c_\alpha$를 정해
   $$
   f(x) = \sum_{\alpha \in A_{d,r}} c_\alpha\, x_1^{\alpha_1} \cdots x_d^{\alpha_d}
   $$
   로 적을 수 있는 함수 $f : \mathbb{R}^d \to \mathbb{R}$ 전체의 집합이다. 그러면 $\dim E_{d,r} = C(d + r, r)$이고
   $$
   \begin{aligned}
   &\operatorname{VCdim} \{\operatorname{pos} f : f \in E_{d,r}\} \\
   &\quad = C(d + r, r)
   \end{aligned}
   $$
   이다.
4. (공) $c \in \mathbb{R}^d$와 $\rho > 0$에 대하여 $\lVert x - c \rVert \le \rho$이면 값이 $1$, 그 밖에서 값이 $0$인 함수를 모두 모은 가설류의 VC 차원은 $d + 1$이다. 특히 평면의 닫힌 원판 전체의 VC 차원은 $3$이다.
:::

:::english
$\operatorname{VCdim}$ is as in the entry on the VC dimension and shattered sets are as in the entry on them; the function $\operatorname{pos} f$ with value $1$ where the real function $f$ is at least $0$ and value $0$ where it is negative is as in the entry on classifiers defined by a function space. Here $d$ is a natural number, $\langle \cdot, \cdot \rangle$ is the standard inner product of $\mathbb{R}^d$, $\lVert \cdot \rVert$ is the norm it defines, and $e_1, \dots, e_d$ is the standard basis. The binomial coefficient $C(n, i)$ is as in the entry on it.

1. (Half-spaces) For $w \in \mathbb{R}^d$ and $b \in \mathbb{R}$ let $f_{w,b}$ be the function with value $\langle w, x \rangle + b$ at $x$. Then
   $$
   \begin{aligned}
   &\operatorname{VCdim} \{\operatorname{pos} f_{w,b} : w \in \mathbb{R}^d,\ b \in \mathbb{R}\} \\
   &\quad = d + 1.
   \end{aligned}
   $$
   The same holds if only $w \ne 0_{\mathbb{R}^d}$ are taken. Both classes shatter $\{0_{\mathbb{R}^d}, e_1, \dots, e_d\}$.
2. (Half-spaces whose boundary passes through the origin) $\operatorname{VCdim} \{\operatorname{pos} f_{w,0} : w \in \mathbb{R}^d\} = d$. The same holds if only $w \ne 0_{\mathbb{R}^d}$ are taken. Both classes shatter $\{e_1, \dots, e_d\}$.
3. (Polynomials) Let $r \ge 0$ be an integer and let $A_{d,r}$ be the set of all sequences $\alpha = (\alpha_1, \dots, \alpha_d)$ of length $d$ of integers $\ge 0$ with $\alpha_1 + \cdots + \alpha_d \le r$. Let $E_{d,r}$ be the set of all functions $f : \mathbb{R}^d \to \mathbb{R}$ that can be written as
   $$
   f(x) = \sum_{\alpha \in A_{d,r}} c_\alpha\, x_1^{\alpha_1} \cdots x_d^{\alpha_d}
   $$
   with a real number $c_\alpha$ for each $\alpha \in A_{d,r}$. Then $\dim E_{d,r} = C(d + r, r)$ and
   $$
   \begin{aligned}
   &\operatorname{VCdim} \{\operatorname{pos} f : f \in E_{d,r}\} \\
   &\quad = C(d + r, r).
   \end{aligned}
   $$
4. (Balls) The class of all functions with value $1$ where $\lVert x - c \rVert \le \rho$ and $0$ elsewhere, for $c \in \mathbb{R}^d$ and $\rho > 0$, has VC dimension $d + 1$. In particular the class of all closed discs in the plane has VC dimension $3$.
:::

## 직관

평면의 한 직선 위에 있지 않은 세 점은 직선 하나로 어떻게든 나눌 수 있습니다. 네 점이 되면 안 되는 나누기가 생깁니다. 네 점이 볼록한 사각형을 이루면 마주 보는 꼭짓점끼리 묶는 나누기가 안 되고, 한 점이 나머지 세 점의 삼각형 안에 있으면 그 점만 떼어 내는 나누기가 안 됩니다. 세 점 이상이 한 직선 위에 있을 때에도 가운데 점을 떼어 낼 수 없습니다.

일반적으로 점 $d + 2$개는 볼록 껍질이 만나는 두 묶음으로 나눌 수 있다는 것이 라돈의 정리입니다. 볼록 껍질이 만나는 두 묶음은 반공간으로 나눌 수 없으므로, 반공간의 VC 차원은 $d + 1$을 넘지 못합니다. 수 $d + 1$은 함수 $\langle w, x \rangle + b$들이 이루는 공간의 차원이기도 합니다.

공은 반공간보다 복잡해 보이지만 VC 차원이 같습니다. $\rho^2 - \lVert x - c \rVert^2$을 풀어 쓰면 $-\lVert x \rVert^2$은 중심과 반지름에 상관없이 늘 같고 나머지는 일차식입니다. 정해진 함수를 더하는 것은 VC 차원을 바꾸지 않습니다.

## 증명

:::idea
모두 함수공간이 정하는 분류기의 정리를 쓴다. 할 일은 함수들의 공간의 차원을 세는 것이다. 공에서는 $-\lVert x \rVert^2$을 더하는 정해진 함수로 본다.
:::

:::hint
(4)에서 반지름이 양수라는 조건은, 유한개의 점 위에서는 빈 무늬와 점 하나짜리 무늬도 작은 공으로 만들 수 있다는 것으로 처리하십시오.
:::

:::proof
함수공간이 정하는 분류기의 VC 차원의 (2)를 "정리 (2)"로 부른다.

**(1)의 증명.** $x$에서의 값이 $x_i$인 함수를 $\xi_i$, 모든 점에서 $1$인 함수를 $\mathbf{1}$이라 하자. $f_{w,b} = w_1 \xi_1 + \cdots + w_d \xi_d + b\mathbf{1}$이므로 $f_{w,b}$ 전체는 $\mathbf{1}, \xi_1, \dots, \xi_d$가 생성하는 $\mathbb{R}^{\mathbb{R}^d}$의 부분공간이다. $f_{w,b}$가 영함수이면 $0_{\mathbb{R}^d}$에서의 값에서 $b = 0$, $e_i$에서의 값에서 $w_i = 0$을 얻으므로 이 함수들은 일차독립이다. 따라서 이 공간의 차원은 $d + 1$이고, 정리 (2)에서 $g$를 영함수로 두면 VC 차원은 $d + 1$이다.

$y_0, y_1, \dots, y_d \in \{0, 1\}$이라 하자. $b = y_0 - \frac{1}{2}$, $w_i = y_i - y_0$으로 두면 $f_{w,b}(0_{\mathbb{R}^d}) = y_0 - \frac{1}{2}$이고 $f_{w,b}(e_i) = y_i - \frac{1}{2}$이므로, $\operatorname{pos} f_{w,b}$는 $0_{\mathbb{R}^d}$에서 $y_0$, $e_i$에서 $y_i$이다. $w = 0_{\mathbb{R}^d}$인 것은 $y_0 = y_1 = \cdots = y_d$일 때뿐이다. 이때 $w = e_1$로 바꾸고 모든 값이 $1$이면 $b = 1$, 모든 값이 $0$이면 $b = -2$로 바꾼다. $\langle e_1, x \rangle$은 이 점들에서 $0$이나 $1$이므로 무늬는 그대로이다. 따라서 $\{0_{\mathbb{R}^d}, e_1, \dots, e_d\}$는 $w \ne 0_{\mathbb{R}^d}$인 것만 모은 가설류로도 부서진다. 그 가설류의 VC 차원은 $d + 1$ 이상이고, VC 차원의 (3)에 의해 $d + 1$ 이하이다.

**(2)의 증명.** $f_{w,0}$ 전체는 일차독립인 $\xi_1, \dots, \xi_d$가 생성하는 $d$차원 공간이므로 정리 (2)에 의해 VC 차원은 $d$이다. $y_1, \dots, y_d \in \{0, 1\}$에 대하여 $w_i = 2y_i - 1$로 두면 $f_{w,0}(e_i) = w_i$는 $y_i = 1$이면 $1$, $y_i = 0$이면 $-1$이고, $d \ge 1$이므로 $w \ne 0_{\mathbb{R}^d}$이다. 따라서 $w \ne 0_{\mathbb{R}^d}$인 것만 모은 가설류도 $\{e_1, \dots, e_d\}$를 부수고, VC 차원의 (3)에 의해 그 VC 차원은 $d$이다.

**(3)의 증명.** $\alpha \in A_{d,r}$을 길이 $d + 1$인 열 $(\alpha_1, \dots, \alpha_d, r - \alpha_1 - \cdots - \alpha_d)$로 보내는 함수는 $A_{d,r}$에서, $0$ 이상인 정수의 길이 $d + 1$인 열 가운데 합이 $r$인 것 전체의 집합으로의 전단사이다. [[number-of-multisets|중복집합의 개수]]의 (1)과 이항계수의 (3)에 의해 $|A_{d,r}| = C(r + d, d) = C(d + r, r)$이다.

$E_{d,r}$은 $x$에서의 값이 $x_1^{\alpha_1} \cdots x_d^{\alpha_d}$인 함수들($\alpha \in A_{d,r}$)이 생성하는 부분공간이다. 이 함수들이 일차독립임을 보이자. 다음을 $d$에 관한 귀납법으로 증명한다. $A$가 $0$ 이상인 정수의 길이 $d$인 열의 유한집합이고 모든 $x \in \mathbb{R}^d$에서 $\sum_{\alpha \in A} c_\alpha x_1^{\alpha_1} \cdots x_d^{\alpha_d} = 0$이면 모든 $c_\alpha$가 $0$이다. $A$를 키우고 새 계수를 $0$으로 두어도 되므로, 어떤 정수 $m \ge 0$에 대하여 $A$가 모든 성분이 $m$ 이하인 열 전체라고 해도 된다.

$d = 1$이면 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (1)이다. $d \ge 2$이고 $d - 1$에서 성립한다고 하자. $\alpha$의 마지막 성분이 $j$인 항을 묶으면 식은
$$
\begin{aligned}
&\sum_{j=0}^{m} q_j(x_1, \dots, x_{d-1})\, x_d^{j} = 0, \\
&q_j(x_1, \dots, x_{d-1}) \\
&\quad = \sum_{\alpha \in A,\ \alpha_d = j} c_\alpha\, x_1^{\alpha_1} \cdots x_{d-1}^{\alpha_{d-1}}
\end{aligned}
$$
이다. $x_1, \dots, x_{d-1}$을 고정하면 왼쪽은 $x_d$의 다항함수로서 모든 실수에서 $0$이므로 $d = 1$인 경우에 의해 모든 $j$에서 $q_j(x_1, \dots, x_{d-1}) = 0$이다. $x_1, \dots, x_{d-1}$은 임의의 실수이므로 귀납 가정을 $q_j$마다 쓰면 모든 $c_\alpha$가 $0$이다.

따라서 $\dim E_{d,r} = |A_{d,r}| = C(d + r, r)$이다. 이 수는 $1$ 이상이므로 정리 (2)에서 VC 차원을 얻는다.

**(4)의 증명.** $g(x) = -\lVert x \rVert^2$이라 하자. [[norm-in-inner-product-space|내적공간의 노름]]의 (5)에 의해 $c \in \mathbb{R}^d$와 $s \in \mathbb{R}$에 대하여
$$
\begin{aligned}
&s - \lVert x - c \rVert^2 \\
&\quad = g(x) + 2\langle c, x \rangle + s - \lVert c \rVert^2
\end{aligned}
$$
이다. $w = 2c$, $b = s - \lVert c \rVert^2$으로 두면 $(c, s)$가 $\mathbb{R}^d \times \mathbb{R}$ 전체를 움직일 때 $(w, b)$도 전체를 움직인다. 따라서 $\mathcal{D} = \{\operatorname{pos}(f_{w,b} + g) : w \in \mathbb{R}^d, b \in \mathbb{R}\}$는 $\lVert x - c \rVert^2 \le s$인 곳에서 $1$인 함수를 모든 $c$와 $s$에 걸쳐 모은 것이고, (1)에서 본 차원과 정리 (2)에 의해 $\operatorname{VCdim} \mathcal{D} = d + 1$이다.

(4)의 가설류는 $s = \rho^2 > 0$인 것만 모은 것이므로 $\mathcal{D}$의 부분집합이고 VC 차원은 $d + 1$ 이하이다. $\mathcal{D}$가 부수는, 원소를 $d + 1$개 갖는 집합을 $C$라 하자. $s \le 0$인 함수가 $C$에 남기는 무늬를 $s > 0$인 함수로도 남길 수 있음을 보이면 된다. $s < 0$이면 무늬는 모두 $0$이다. $C$에 속하지 않는 점 $p$를 잡고 $C$의 점과 $p$ 사이의 거리 가운데 가장 작은 것보다 작은 양수를 $\rho$라 하면, $p$를 중심으로 반지름이 $\rho$인 공은 $C$의 점을 품지 않는다. $s = 0$이면 값이 $1$인 점은 $c$뿐이다. $C$의 점 가운데 $c$와 다른 것과 $c$ 사이의 거리 가운데 가장 작은 것보다 작은 양수를 $\rho$라 하면(그런 점이 없으면 $\rho = 1$) $c$를 중심으로 반지름이 $\rho$인 공이 같은 무늬를 남긴다. 따라서 (4)의 가설류도 $C$를 부순다.
:::

:::remark[라돈의 정리로 얻는 위쪽 한계]
(1)의 위쪽 한계는 차원을 세지 않고도 얻을 수 있다. $C \subseteq \mathbb{R}^d$가 원소를 $d + 2$개 갖는다고 하자. [[radon-theorem|라돈의 정리]]의 (2)에 의해 $C = C_1 \cup C_2$이고 서로소이며 둘 다 공집합이 아니고, $\operatorname{conv} C_1$과 $\operatorname{conv} C_2$에 모두 속하는 점 $p$가 있다. $C_1$에서 $1$이고 $C_2$에서 $0$인 무늬를 $\operatorname{pos} f_{w,b}$가 남긴다고 하자. $p$는 $C_1$의 점들의 볼록결합이고 $f_{w,b}$의 볼록결합에서의 값은 값의 볼록결합이므로 $f_{w,b}(p) \ge 0$이다. 같은 까닭으로 $p$는 $C_2$의 점들의 볼록결합이므로 $f_{w,b}(p) < 0$이다. 이것은 모순이므로 $C$는 부서지지 않는다.
:::

## 예시와 반례

:::example[평면의 이차곡선]
$d = 2$, $r = 2$이면 $C(4, 2) = 6$입니다. 식 $c_0 + c_1 x_1 + c_2 x_2 + c_3 x_1^2 + c_4 x_1 x_2 + c_5 x_2^2$이 $0$ 이상인 곳을 표시하는 가설류의 VC 차원은 $6$입니다. 타원과 쌍곡선으로 나누는 것이 모두 여기에 들어 있으므로, 닫힌 타원의 내부와 경계를 표시하는 가설류의 VC 차원은 $6$ 이하입니다.
:::

:::example[수직선 위의 반공간과 공]
$d = 1$이면 (1)의 가설류는 $x \ge a$ 꼴과 $x \le a$ 꼴의 반직선, 그리고 전체와 공집합을 표시하고, VC 차원은 $2$입니다. (4)의 가설류는 길이가 양수인 닫힌구간을 표시하고 VC 차원은 역시 $2$입니다.
:::

:::counterexample[점의 자리를 잘못 고르면 부서지지 않는다]
평면에서 VC 차원이 $3$이라고 해서 점 세 개가 늘 부서지는 것은 아닙니다. 한 직선 위의 세 점 $(0, 0), (1, 0), (2, 0)$에서 가운데 점만 $0$인 무늬는 반공간으로 나타나지 않습니다. 세 값 $f(0, 0)$, $f(1, 0)$, $f(2, 0)$에서 가운데 값은 양 끝 값의 평균이기 때문입니다.
:::

## 확인 질문

:::check[3 차원 공간에서 점 다섯 개를 어떻게 놓아도 평면으로 나눌 수 없는 표시가 있는가?]
있습니다. 서로 다른 점 다섯 개의 집합은 (1)에 의해 반공간으로 부서지지 않습니다. 점이 네 개이면 원점과 $e_1, e_2, e_3$처럼 모든 표시를 나눌 수 있는 자리가 있습니다.
:::

:::check[r = 0 이면 (3)은 무엇을 말하는가?]
$E_{d,0}$은 상수함수 전체이고 $C(d, 0) = 1$입니다. 모든 점에서 $1$인 함수와 모든 점에서 $0$인 함수로 이루어진 가설류의 VC 차원이 $1$이라는 뜻입니다.
:::
