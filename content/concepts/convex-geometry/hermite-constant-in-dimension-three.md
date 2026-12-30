---
title: 3차원의 에르미트 상수
title_en: Hermite's Constant in Dimension Three
aliases: [γ₃, 3차원 격자의 연속 최소의 곱, 3차원에서 가장 짧은 벡터의 한계, Hermite constant in dimension three, product of successive minima in dimension three]
kind: theorem
field: convex-geometry
msc: ["11H50", "11H31", "11H55"]
level: undergrad
summary: "3차원 격자에서 연속 최소 세 개의 제곱의 곱은 여부피의 제곱의 두 배를 넘지 않는다. 이로부터 3차원의 에르미트 상수가 2 의 세제곱근이고 근 격자 𝔏(D₃) 이 이 값을 갖는다는 것을 얻는다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, linear-combination-and-span, norm-in-inner-product-space, lattice-in-rn, successive-minima, hermite-constant, root-lattices-a-and-d, gauss-reduced-basis-in-the-plane, triangle-covering-lemma, lattice-in-a-subspace, gram-matrix-of-a-lattice, sections-and-projections-of-a-lattice]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "4절 Constructions, D_n 을 정한 뒤의 문단, p.11"
    checked: original
    note: "D₃, D₄, D₅ 가 격자 채우기 가운데 가장 좋다는 것이 증명되어 있다고 적고 다른 문헌을 가리킨다. 3 차원에서 이 문장은 (2)와 같은 뜻이다. 증명은 이 문단에 적혀 있지 않고, 이 항목은 (1)의 부등식을 직접 증명해 얻는다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.1절 Lattice Packings, 세 격자의 기저, p.2"
    checked: original
    note: "3 차원에서 가장 조밀한 채우기를 주는 격자의 기저를 적는다. 그 벡터를 √2 로 나누면 성분의 합이 짝수인 정수점이고 𝔏(D₃)을 √2 배로 늘인 격자이다. (2)에서 γ₃ 을 이루는 격자이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathfrak{L}$은 [[lattice-in-rn|ℝ³ 의 격자]]이고 $\operatorname{covol}(\mathfrak{L})$은 그 여부피이다. $\lambda_1(\mathfrak{L})$, $\lambda_2(\mathfrak{L})$, $\lambda_3(\mathfrak{L})$은 [[successive-minima|연속 최소]], $\gamma_3$과 에르미트 불변량 $\gamma(\mathfrak{L})$은 [[hermite-constant|에르미트 상수]], $\mathfrak{L}(\mathrm{D}_3)$은 [[root-lattices-a-and-d|근 격자]]의 것이다.

1. (연속 최소의 곱) 다음이 성립한다.
   $$
   \begin{aligned}
   &\lambda_1(\mathfrak{L})^2\,\lambda_2(\mathfrak{L})^2\,\lambda_3(\mathfrak{L})^2 \\
   &\quad \le 2\operatorname{covol}(\mathfrak{L})^2
   \end{aligned}
   $$
2. ($3$차원의 에르미트 상수) $\gamma_3 = 2^{1/3}$이고 $\gamma(\mathfrak{L}(\mathrm{D}_3)) = \gamma_3$이다.
:::

:::english
$\mathfrak{L}$ is a lattice in $\mathbb{R}^3$ with covolume $\operatorname{covol}(\mathfrak{L})$. The successive minima $\lambda_1(\mathfrak{L})$, $\lambda_2(\mathfrak{L})$, $\lambda_3(\mathfrak{L})$, Hermite's constant $\gamma_3$, the Hermite invariant $\gamma(\mathfrak{L})$ and the root lattice $\mathfrak{L}(\mathrm{D}_3)$ are as in the corresponding entries.

1. (Product of the successive minima)
   $$
   \begin{aligned}
   &\lambda_1(\mathfrak{L})^2\,\lambda_2(\mathfrak{L})^2\,\lambda_3(\mathfrak{L})^2 \\
   &\quad \le 2\operatorname{covol}(\mathfrak{L})^2.
   \end{aligned}
   $$
2. (Hermite's constant in dimension three) $\gamma_3 = 2^{1/3}$ and $\gamma(\mathfrak{L}(\mathrm{D}_3)) = \gamma_3$.
:::

## 직관

$3$차원 격자는 평면 격자를 층층이 쌓은 것입니다. 바닥 층에는 가장 짧은 두 벡터가 놓이고, 그 위의 층은 같은 평면 격자를 옆으로 조금 밀어 높이 $h$만큼 올린 것입니다. 여부피는 바닥 층의 여부피에 $h$를 곱한 것이므로, 여부피가 작으려면 층이 낮아야 합니다.

층을 얼마나 낮출 수 있을까요? 위층의 점을 바닥에 내린 그림자는 바닥 격자의 어떤 점에서 외접원의 반지름 $\rho$보다 멀지 않습니다. 그래서 위층의 점 가운데 바닥의 어떤 격자점과의 거리의 제곱이 $h^2 + \rho^2$ 이하인 것이 있습니다. 이 차이도 격자의 벡터이고 바닥 층에 있지 않으므로 $\lambda_3$보다 짧을 수 없습니다. 따라서 $h^2$은 $\lambda_3^2 - \rho^2$보다 작을 수 없습니다.

과일 가게에서 오렌지를 쌓을 때 위층의 오렌지를 아래층의 오목한 곳에 놓는 것과 같습니다. 가장 오목한 곳은 이웃한 세 오렌지에서 같은 거리에 있는 점이고, 거기서 층의 높이가 가장 낮아집니다.

## 증명

:::idea
바닥 층에는 [[gauss-reduced-basis-in-the-plane|평면 격자의 가우스 축소 기저]]를, 층의 높이에는 [[triangle-covering-lemma|삼각형의 외접원과 격자의 덮기]]를 씁니다. 남는 것은 네 수 사이의 부등식입니다.
:::

:::hint
$a = \lambda_1^2$, $b = \lambda_2^2$, $c = \lambda_3^2$, $u = 2\langle v_1, v_2 \rangle$로 두고 $4\operatorname{covol}^2 - 2abc$를 $a$, $b$, $c$, $u$로 아래에서 어림해 보십시오. $0 \le u \le a \le b \le c$입니다.
:::

:::proof
**1의 증명.** [[successive-minima|연속 최소]]의 (3)의 (i)에 의해 $\lVert v_i \rVert = \lambda_i(\mathfrak{L})$인 일차독립인 $v_1, v_2, v_3 \in \mathfrak{L}$이 있다. $a = \lVert v_1 \rVert^2$, $b = \lVert v_2 \rVert^2$, $c = \lVert v_3 \rVert^2$이라 하면 $0 < a \le b \le c$이다. $W = \operatorname{span}(v_1, v_2)$, $M = \mathfrak{L} \cap W$로 둔다. [[lattice-in-a-subspace|부분공간의 격자]]의 (5)에 의해 $M$은 $W$의 격자이다.

(바닥 층) $v_1$은 $M$의 가장 짧은 벡터이고, 연속 최소의 (3)의 (ii)에 의해 $\operatorname{span}(v_1)$에 들지 않는 $x \in M$은 $\lVert x \rVert \ge \lambda_2(\mathfrak{L}) = \lVert v_2 \rVert$이다. 따라서 가우스 축소 기저의 (1)에 의해 $v_1, v_2$는 $M$의 가우스 축소 기저이다. $v_2$를 $-v_2$로 바꾸어도 지금까지의 조건은 그대로이므로 $u = 2\langle v_1, v_2 \rangle \ge 0$이라 해도 된다. 그러면 $0 \le u \le a$이다. $\Delta = ab - \frac{1}{4}u^2$, $e = \lVert v_1 - v_2 \rVert^2 = a + b - u$로 두면 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (1)에 의해 $\operatorname{covol}_W(M)^2 = \Delta$이다.

(층의 높이) $P$가 $W^\perp$로의 직교사영이고 $p$와 $h = \lVert p \rVert$가 [[sections-and-projections-of-a-lattice|격자의 단면과 사영의 여부피]]의 (2)의 것이라 하자. 그 (i)에 의해 $\operatorname{covol}(\mathfrak{L})^2 = h^2\Delta$이다. $Pb_0 = p$인 $b_0 \in \mathfrak{L}$을 잡고 $b_0 = w + p$, $w \in W$로 쓴다. 삼각형의 외접원과 격자의 덮기의 (2)를 $w$에 쓰면 $\lVert w - z \rVert \le \rho$인 $z \in M$이 있고, 그 (1)에 의해 $\rho^2 = \dfrac{abe}{4\Delta}$이다. $b_0 - z = (w - z) + p$는 $\mathfrak{L}$의 원소이고 $p \ne 0$이므로 $W$에 들지 않는다. $w - z \in W$와 $p \in W^\perp$는 직교하므로 연속 최소의 (3)의 (ii)에 의해
$$
c \le \lVert b_0 - z \rVert^2 \le \rho^2 + h^2
$$
이다. $\Delta > 0$을 곱해 정리하면 $\operatorname{covol}(\mathfrak{L})^2 = h^2\Delta \ge c\Delta - \frac{1}{4}abe$이다.

(부등식) 따라서
$$
\begin{aligned}
&4\operatorname{covol}(\mathfrak{L})^2 - 2abc \\
&\quad \ge c(4ab - u^2) - abe - 2abc \\
&\quad = c(2ab - u^2) - ab(a + b - u)
\end{aligned}
$$
이다. $u^2 \le a^2 \le ab$이므로 $2ab - u^2 > 0$이고, $c \ge b$이므로 이 값은
$$
\begin{aligned}
&b(2ab - u^2) - ab(a + b - u) \\
&\quad = b\bigl(ab - a^2 + au - u^2\bigr) \\
&\quad = b\bigl(a(b - a) + u(a - u)\bigr)
\end{aligned}
$$
이상이다. $a \le b$이고 $0 \le u \le a$이므로 이것은 $0$ 이상이다. 곧 $abc \le 2\operatorname{covol}(\mathfrak{L})^2$이다.

**2의 증명.** $\lambda_1(\mathfrak{L}) \le \lambda_2(\mathfrak{L}) \le \lambda_3(\mathfrak{L})$이므로 (1)에 의해 $\lambda_1(\mathfrak{L})^6 \le 2\operatorname{covol}(\mathfrak{L})^2$이고, 세제곱근을 잡으면 $\gamma(\mathfrak{L}) \le 2^{1/3}$이다. 이것이 $\mathbb{R}^3$의 모든 격자에서 성립하므로 $\gamma_3 \le 2^{1/3}$이다. 근 격자의 (2)와 (3)에 의해 $\mathfrak{L}(\mathrm{D}_3)$의 여부피는 $2$이고 $\lambda_1(\mathfrak{L}(\mathrm{D}_3))^2 = 2$이므로 $\gamma(\mathfrak{L}(\mathrm{D}_3)) = 2 \cdot 2^{-2/3} = 2^{1/3}$이다. 따라서 $\gamma_3 = 2^{1/3}$이다.
:::

## 예시와 반례

:::example[$\mathfrak{L}(\mathrm{D}_3)$에서 증명을 따라가기]
$v_1 = (1, 1, 0)$, $v_2 = (1, 0, 1)$, $v_3 = (0, 1, 1)$은 노름의 제곱이 모두 $2$이고 $u = 2\langle v_1, v_2 \rangle = 2$입니다. $\Delta = 4 - 1 = 3$, $e = 2$이므로 $\rho^2 = \frac{8}{12} = \frac{2}{3}$이고, $h^2 = \frac{\operatorname{covol}^2}{\Delta} = \frac{4}{3}$입니다. $h^2 + \rho^2 = 2 = \lambda_3^2$이므로 위층의 점이 바로 바닥의 오목한 곳 위에 놓입니다. (1)의 두 변은 $8$과 $8$로 같습니다.
:::

:::example[정사각 격자를 쌓기]
$t \ge \frac{1}{\sqrt{2}}$이고 $b_3 = (\frac{1}{2}, \frac{1}{2}, t)$일 때 $e_1$, $e_2$, $b_3$이 정하는 격자를 봅시다. 바닥은 정사각 격자이고 위층의 점은 정사각형의 가운데 위에 놓입니다. $\lambda_1 = \lambda_2 = 1$, $\lambda_3^2 = \frac{1}{2} + t^2$이고 여부피는 $t$이므로 (1)의 두 변은 $\frac{1}{2} + t^2$과 $2t^2$입니다. 등호는 $t = \frac{1}{\sqrt{2}}$일 때만 성립하고, 이때 세 연속 최소가 모두 $1$입니다. 바닥이 정사각 격자여도 등호가 성립할 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}^3$에서 (1)의 두 변은 얼마인가?]
세 연속 최소가 모두 $1$이고 여부피가 $1$이므로 $1$과 $2$입니다. 등호가 성립하지 않습니다. 증명에서 $u = 0$, $a = b = c = 1$이면 $\rho^2 = \frac{1}{2}$이므로 층의 높이를 $\frac{1}{\sqrt{2}}$까지 낮출 수 있는데, $\mathbb{Z}^3$의 층의 높이는 $1$입니다.
:::

:::check[여부피가 $1$인 $\mathbb{R}^3$의 격자에서 가장 짧은 벡터의 길이는 얼마를 넘지 못하는가?]
$\lambda_1^2 \le 2^{1/3}$이므로 $\lambda_1 \le 2^{1/6} \approx 1.122$입니다. (2)에 의해 $\mathfrak{L}(\mathrm{D}_3)$을 여부피가 $1$이 되도록 줄이면 이 길이가 됩니다.
:::
