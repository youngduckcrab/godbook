---
title: 격자 채우기와 채우기 밀도
title_en: Lattice Packings and Packing Density
aliases: [격자 채우기, 채우기 밀도, 격자의 공 채우기, 격자 채우기의 최대 밀도, 채우기 반지름, lattice sphere packing, packing density, packing radius]
kind: definition
field: convex-geometry
msc: ["52C17", "11H31"]
level: undergrad
summary: "격자의 점을 중심으로 하고 반지름이 같은 열린 공들은 지름이 가장 짧은 벡터의 길이를 넘지 않을 때 서로 겹치지 않는다. 가장 큰 반지름을 썼을 때 공간에서 공이 차지하는 비율이 채우기 밀도이고, 격자 채우기의 밀도의 상한은 에르미트 상수로 정해진다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality-for-norm, set-operations, subset-of-finite-set, power-of-a-real-number, real-power, volume-under-linear-map, lattice-in-rn, successive-minima, open-ball, jordan-measurable-set, volume-of-the-n-ball, hermite-constant, gram-matrix-of-a-lattice, jordan-measurable-set-operations, limit-of-sum-and-product, squeeze-lemma, gauss-reduced-basis-in-the-plane]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "1절 Introduction, 밀도의 정의, p.5, 4절 Constructions 의 처음, packing radius 와 격자 채우기의 밀도, p.10"
    checked: original
    note: "가장 짧은 0 이 아닌 벡터의 길이의 절반을 격자의 packing radius 라 하고, 격자 채우기에는 기본 칸 하나에 공이 하나씩 있으므로 밀도가 공과 칸의 부피의 비라고 적는다. 1절은 일반 채우기의 밀도를 반지름 r 인 공에서 덮인 부분의 비의 극한으로 다룬다. 이 항목은 이 비로 밀도를 정하고, 큰 공 안에서 덮인 부피의 비의 극한이 되는 것을 (2)에서 증명한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.4절 Extreme forms and sphere packings, Remark 3.33 b), p.47"
    checked: original
    note: "가장 짧은 벡터의 길이가 1 이 되도록 놓은 격자에서 반지름이 1/2 인 공의 부피를 그람 행렬식의 제곱근으로 나눈 값을 적고, 행렬식이 가장 작은 격자가 가장 조밀한 격자 채우기를 준다고 적는다. (4)가 에르미트 상수로 적은 같은 관계이다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.1절 Lattice Packings, pp.2–3"
    checked: original
    note: "격자가 정하는 채우기의 밀도를 반지름이 가장 짧은 벡터의 길이의 절반인 공의 부피와 ℝⁿ/L 의 부피의 비로 정한다. 이 항목의 δ(𝔏)과 같은 식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이다. 여부피 $\operatorname{covol}$은 그 항목의 것이고 $\lambda_1(\mathfrak{L})$은 [[successive-minima|연속 최소]], 열린 공 $B(p, r)$은 [[open-ball|열린 공과 닫힌 공]], 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $\gamma_n$과 $\gamma(\mathfrak{L})$은 [[hermite-constant|에르미트 상수]]의 것이다.

**격자 채우기.** $r > 0$이라 하자. $\mathfrak{L}$의 서로 다른 두 점 $x$, $y$에서 언제나 $B(x, r) \cap B(y, r) = \emptyset$이면, 공 $B(x, r)$, $x \in \mathfrak{L}$ 전체를 $\mathfrak{L}$이 정하는 반지름 $r$의 **격자 채우기**(lattice packing)라 한다.

**채우기 밀도.**
$$
\delta(\mathfrak{L}) = \frac{\kappa_n\,(\lambda_1(\mathfrak{L})/2)^n}{\operatorname{covol}(\mathfrak{L})}
$$
을 $\mathfrak{L}$의 **채우기 밀도**(packing density)라 한다. 반지름이 $\frac{1}{2}\lambda_1(\mathfrak{L})$인 공의 부피를 여부피로 나눈 것이다. $\mathbb{R}^n$의 격자 전체에 걸친 $\delta(\mathfrak{L})$의 상한을 $\delta_n$으로 쓰고 $n$차원 **격자 채우기의 최대 밀도**라 부른다. 아래 (4)에 의해 이 상한은 있다.

다음이 성립한다.

1. (겹치지 않을 조건) $r > 0$에 대하여 $\mathfrak{L}$이 정하는 반지름 $r$의 격자 채우기가 있는 것은 정확히 $2r \le \lambda_1(\mathfrak{L})$일 때이다.
2. (밀도의 뜻) $0 < r \le \frac{1}{2}\lambda_1(\mathfrak{L})$이고 $U$가 $B(x, r)$, $x \in \mathfrak{L}$ 전체의 합집합이라 하자. 자연수 $m$마다 $U \cap B(0, m)$은 조르당 가측이고
   $$
   \begin{aligned}
   &\lim_{m \to \infty} \frac{\operatorname{vol}(U \cap B(0, m))}{\operatorname{vol}(B(0, m))} \\
   &\quad = \frac{\kappa_n r^n}{\operatorname{covol}(\mathfrak{L})}
   \end{aligned}
   $$
   이다. 특히 $r = \frac{1}{2}\lambda_1(\mathfrak{L})$이면 극한은 $\delta(\mathfrak{L})$이다.
3. (에르미트 불변량) $\delta(\mathfrak{L}) = \kappa_n\Bigl(\dfrac{\gamma(\mathfrak{L})}{4}\Bigr)^{n/2}$이고 $0 < \delta(\mathfrak{L}) \le 1$이다. $c$가 $0$이 아닌 실수이면 $\delta(c\mathfrak{L}) = \delta(\mathfrak{L})$이고, $\mathfrak{L}'$이 $\mathfrak{L}$과 [[gram-matrix-of-a-lattice|등거리 동치]]인 $\mathbb{R}^n$의 격자이면 $\delta(\mathfrak{L}') = \delta(\mathfrak{L})$이다.
4. (최대 밀도) $\delta_n = \kappa_n\Bigl(\dfrac{\gamma_n}{4}\Bigr)^{n/2} \le 1$이다. $\delta(\mathfrak{L}) = \delta_n$인 것은 정확히 $\gamma(\mathfrak{L}) = \gamma_n$일 때이다.
:::

:::english
$n$ is a natural number and $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$. The covolume, $\lambda_1(\mathfrak{L})$, the open ball $B(p, r)$, the volume, $\kappa_n$, $\gamma_n$ and $\gamma(\mathfrak{L})$ are as in the corresponding entries.

**Lattice packing.** Let $r > 0$. If $B(x, r) \cap B(y, r) = \emptyset$ for any two distinct points $x$, $y$ of $\mathfrak{L}$, then the balls $B(x, r)$, $x \in \mathfrak{L}$, form the **lattice packing** of radius $r$ determined by $\mathfrak{L}$.

**Packing density.**
$$
\delta(\mathfrak{L}) = \frac{\kappa_n\,(\lambda_1(\mathfrak{L})/2)^n}{\operatorname{covol}(\mathfrak{L})}
$$
is the **packing density** of $\mathfrak{L}$, the volume of a ball of radius $\frac{1}{2}\lambda_1(\mathfrak{L})$ divided by the covolume. The supremum of $\delta(\mathfrak{L})$ over all lattices in $\mathbb{R}^n$ is denoted $\delta_n$ and called the **maximal density of lattice packings** in dimension $n$. It exists by (4) below.

The following hold.

1. (When balls do not overlap) For $r > 0$, the lattice $\mathfrak{L}$ determines a lattice packing of radius $r$ if and only if $2r \le \lambda_1(\mathfrak{L})$.
2. (Meaning of the density) Let $0 < r \le \frac{1}{2}\lambda_1(\mathfrak{L})$ and let $U$ be the union of all $B(x, r)$, $x \in \mathfrak{L}$. For each natural number $m$ the set $U \cap B(0, m)$ is Jordan measurable, and
   $$
   \begin{aligned}
   &\lim_{m \to \infty} \frac{\operatorname{vol}(U \cap B(0, m))}{\operatorname{vol}(B(0, m))} \\
   &\quad = \frac{\kappa_n r^n}{\operatorname{covol}(\mathfrak{L})}.
   \end{aligned}
   $$
   In particular the limit is $\delta(\mathfrak{L})$ when $r = \frac{1}{2}\lambda_1(\mathfrak{L})$.
3. (Hermite invariant) $\delta(\mathfrak{L}) = \kappa_n\Bigl(\dfrac{\gamma(\mathfrak{L})}{4}\Bigr)^{n/2}$ and $0 < \delta(\mathfrak{L}) \le 1$. If $c$ is a nonzero real number, then $\delta(c\mathfrak{L}) = \delta(\mathfrak{L})$, and if $\mathfrak{L}'$ is a lattice in $\mathbb{R}^n$ isometric to $\mathfrak{L}$, then $\delta(\mathfrak{L}') = \delta(\mathfrak{L})$.
4. (Maximal density) $\delta_n = \kappa_n\Bigl(\dfrac{\gamma_n}{4}\Bigr)^{n/2} \le 1$. We have $\delta(\mathfrak{L}) = \delta_n$ if and only if $\gamma(\mathfrak{L}) = \gamma_n$.
:::

## 직관

상자에 같은 크기의 구슬을 담을 때 구슬이 차지하는 부피의 비율이 밀도입니다. 격자 채우기는 구슬의 중심을 격자의 점에 놓은 것입니다. 구슬을 키우다 보면 이웃한 구슬이 맞닿는데, 가장 가까운 두 격자점 사이의 거리가 $\lambda_1$이므로 그때의 반지름은 $\frac{1}{2}\lambda_1$입니다.

밀도를 재려고 끝없는 공간을 다 볼 필요는 없습니다. 격자의 점마다 기본 칸이 하나씩 있고 칸들은 공간을 빈틈없이 덮습니다. 구슬 하나에 칸 하나가 짝지어지므로 비율은 구슬의 부피를 칸의 부피로 나눈 것입니다. 구슬이 자기 칸 안에 들어 있지 않아도 됩니다. 큰 공 안에서 개수를 세면 어긋나는 것은 가장자리뿐이고, 가장자리의 몫은 공을 키울수록 작아집니다.

그러니 여부피가 같은 격자들 가운데 가장 조밀한 것을 찾는 일은 가장 짧은 벡터가 가장 긴 것을 찾는 일입니다. 에르미트 상수를 구하는 문제와 격자 채우기의 문제는 같은 문제입니다.

## 증명

:::idea
(2)는 큰 공을 기본 칸으로 덮어 격자점의 개수를 어림하고, 그 개수에 공 하나의 부피를 곱하는 것입니다. (3)과 (4)는 정의의 식을 $\gamma$로 고쳐 쓰는 것입니다.
:::

:::hint
$\lVert x \rVert < R$인 격자점 $x$마다 칸 $x + F$를 놓으면 그 합집합은 어떤 공을 포함하고 어떤 공에 포함됩니까?
:::

:::proof
**1의 증명.** $2r \le \lambda_1(\mathfrak{L})$이고 $z \in B(x, r) \cap B(y, r)$, $x, y \in \mathfrak{L}$이라 하자. $\lVert x - y \rVert \le \lVert x - z \rVert + \lVert z - y \rVert < 2r \le \lambda_1(\mathfrak{L})$이고 $x - y \in \mathfrak{L}$이므로 $x = y$이다. 거꾸로 $2r > \lambda_1(\mathfrak{L})$이면 $\mathfrak{L}$의 가장 짧은 벡터 $v$에 대하여 $\frac{1}{2}v$는 $0$과 $v$에서 거리가 $\frac{1}{2}\lambda_1(\mathfrak{L}) < r$이므로 $B(0, r) \cap B(v, r)$에 든다.

**2의 증명.** $\kappa_n r^n = \beta$, $\operatorname{covol}(\mathfrak{L}) = d$로 쓰자. 실수 $R > 0$에 대하여 $\lVert x \rVert < R$인 $x \in \mathfrak{L}$의 개수를 $N(R)$이라 하면 격자의 (3)에 의해 이것은 유한하다. $F$를 $\mathfrak{L}$의 한 기본 칸이라 하고 모든 $f \in F$에서 $\lVert f \rVert \le t$인 실수 $t > 0$을 잡는다.

(격자점 세기) $R > t$라 하자. $\lVert x \rVert < R$인 $x \in \mathfrak{L}$에 걸친 $x + F$의 합집합을 $E$라 하면 $E \subseteq B(0, R + t)$이다. $y \in B(0, R - t)$이면 격자의 (5)의 (i)에 의해 $y = x + f$, $x \in \mathfrak{L}$, $f \in F$로 쓰이고 $\lVert x \rVert \le \lVert y \rVert + \lVert f \rVert < R$이므로 $y \in E$이다. 같은 (i)에 의해 $x + F$들은 서로소이고, 격자의 (5)의 (ii)와 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 $\operatorname{vol}(E) = N(R)d$이다. 따라서
$$
\frac{\kappa_n(R - t)^n}{d} \le N(R) \le \frac{\kappa_n(R + t)^n}{d}
$$
이다.

(공 세기) $m$이 자연수라 하자. $B(x, r)$가 $B(0, m)$과 만나면 $\lVert x \rVert < m + r$이므로 $U \cap B(0, m)$은 유한 개의 $B(x, r) \cap B(0, m)$의 합집합이고, 조르당 가측이다. $m > r + t$라 하자. $\lVert x \rVert < m - r$이면 $B(x, r) \subseteq B(0, m)$이다. (1)에 의해 공들은 서로소이므로
$$
\begin{aligned}
N(m - r)\beta &\le \operatorname{vol}(U \cap B(0, m)) \\
&\le N(m + r)\beta
\end{aligned}
$$
이다. 앞의 어림을 넣고 $\operatorname{vol}(B(0, m)) = \kappa_n m^n$으로 나누면, 문제의 비는
$$
\frac{\beta}{d}\Bigl(1 - \frac{r + t}{m}\Bigr)^n, \quad \frac{\beta}{d}\Bigl(1 + \frac{r + t}{m}\Bigr)^n
$$
사이에 있다. 두 식은 $m \to \infty$일 때 모두 $\frac{\beta}{d}$로 수렴하므로([[limit-of-sum-and-product|극한의 사칙연산]]) [[squeeze-lemma|조임 정리]]의 (2)에 의해 비의 극한은 $\frac{\beta}{d}$이다.

**3의 증명.** $\gamma(\mathfrak{L}) = \lambda_1(\mathfrak{L})^2 \operatorname{covol}(\mathfrak{L})^{-2/n}$이므로 $\gamma(\mathfrak{L})^{n/2} = \lambda_1(\mathfrak{L})^n \operatorname{covol}(\mathfrak{L})^{-1}$이고 $4^{n/2} = 2^n$이다. 이것을 밀도의 정의에 넣으면 등식을 얻는다. 에르미트 상수의 (1)에 의해 $0 < \gamma(\mathfrak{L}) \le 4\kappa_n^{-2/n}$이므로 $0 < \delta(\mathfrak{L}) \le \kappa_n \cdot \kappa_n^{-1} = 1$이다. 나머지는 에르미트 상수의 (2)이다.

**4의 증명.** 양수 $g$에 대한 $\kappa_n(g/4)^{n/2}$은 순증가한다. 따라서 양수 $g$에 대하여, 모든 격자에서 $\delta(\mathfrak{L}) \le \kappa_n(g/4)^{n/2}$인 것은 정확히 모든 격자에서 $\gamma(\mathfrak{L}) \le g$일 때이고, 이것은 에르미트 상수의 (1)에 의해 정확히 $g \ge \gamma_n$일 때이다. 양수는 모두 $\kappa_n(g/4)^{n/2}$의 꼴이고 $\delta(\mathfrak{L})$은 양수이므로, $\delta(\mathfrak{L})$ 전체의 가장 작은 상계는 $\kappa_n(\gamma_n/4)^{n/2}$이다. (3)에 의해 $1$이 상계이므로 이것은 $1$ 이하이다. 마지막 문장은 (3)과 순증가에서 나온다.
:::

## 예시와 반례

:::example[정수점에 놓은 공]
$\mathbb{Z}^n$에서 $\lambda_1 = 1$이고 여부피는 $1$이므로 $\delta(\mathbb{Z}^n) = \frac{\kappa_n}{2^n}$입니다. $n = 1$이면 $1$이고, 길이가 $1$인 열린구간들이 끝점만 남기고 직선을 덮습니다. $n = 2$이면 $\frac{\pi}{4} \approx 0.785$이고, $n = 3$이면 $\frac{\pi}{6} \approx 0.524$입니다.
:::

:::counterexample[자기 칸을 벗어나는 공]
공이 기본 칸 안에 들어가야 비를 계산할 수 있는 것은 아닙니다. $\mathbb{Z}^2$의 $\mathbb{Z}$-기저 $(1, 0)$, $(5, 1)$의 기본 칸은 길쭉한 평행사변형이고, 반지름이 $\frac{1}{2}$인 원을 옮겨 이 안에 넣을 수 없습니다. 칸의 두 긴 변 사이의 거리는 $\frac{1}{\sqrt{26}}$이고 이것은 $1$보다 작습니다. 그래도 밀도는 여전히 $\frac{\pi}{4}$입니다. 밀도는 $\mathbb{Z}$-기저를 고르는 방법에 따르지 않습니다.
:::

## 확인 질문

:::check[$r < \frac{1}{2}\lambda_1(\mathfrak{L})$인 공을 쓰면 (2)의 극한은 $\delta(\mathfrak{L})$의 몇 배인가?]
$\bigl(\frac{2r}{\lambda_1(\mathfrak{L})}\bigr)^n$배입니다. 반지름을 절반으로 줄이면 $2^{-n}$배가 됩니다. $n$이 크면 반지름을 조금만 줄여도 밀도가 많이 줄어듭니다.
:::

:::check[$\mathbb{R}^2$에 $\delta(\mathfrak{L}) = 1$인 격자가 있는가?]
없습니다. [[gauss-reduced-basis-in-the-plane|평면 격자의 가우스 축소 기저]]의 (4)에 의해 $\gamma_2 = \frac{2}{\sqrt{3}}$이므로 $\delta_2 = \pi \cdot \frac{1}{2\sqrt{3}} \approx 0.907$이고 $1$보다 작습니다.
:::
