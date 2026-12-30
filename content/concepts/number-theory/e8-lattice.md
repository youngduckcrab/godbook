---
title: "격자 𝔏(E₈)"
title_en: "The Lattice of Type E₈"
aliases: [E8 격자, 𝔏(E₈), E₈ 격자, E8 lattice, Gosset lattice, E8 root lattice]
kind: theorem
field: number-theory
msc: ["11H06", "11H56", "17B22"]
level: undergrad
summary: "좌표가 모두 정수이거나 모두 정수에 ½ 을 더한 수이고 좌표의 합이 짝수인 ℝ⁸ 의 점 전체는 짝수 유니모듈러 격자이다. 근계 E₈ 의 240 개의 근이 이 격자의 가장 짧은 원소 전체이고 E₈ 의 밑이 ℤ-기저임을 증명한다. 이 격자가 확장 해밍 부호에서 구성 A로 만든 격자와 등거리 동치임을 보인다."
proof: full
requires: [even-and-odd, integers-modulo-n, square-root-exists, real-function-space, matrix, determinant, orthogonal-matrix, matrix-vector-product, standard-basis, standard-inner-product, norm-in-inner-product-space, subgroup, left-coset, lagrange-theorem, block-triangular-determinant, doubly-even-self-dual-codes, construction-a, lattice-in-rn, dual-lattice, gram-matrix-of-a-lattice, integral-and-unimodular-lattices, root-lattices-a-and-d, exceptional-root-systems]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "4절 Constructions, p.11–12, Exercise 4.1, 4.2"
    checked: original
    note: "𝔏(D₈) 과 그것을 모든 좌표가 ½ 인 벡터만큼 옮긴 것을 합쳐 이 격자를 만든다. 격자가 된다는 것은 Exercise 4.1, 가장 짧은 벡터를 구하는 것은 Exercise 4.2 로 남긴다. 이 항목은 두 가지를 증명하고, 짝수 유니모듈러 격자라는 것과 ℤ-기저도 함께 다룬다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.2절 The E8 Lattice, p.4–5"
    checked: original
    note: "이 격자를 길이 8 의 부호에서 구성 A로 만들어 정의하고, 가장 짧은 벡터 240 개를 부호어의 무게로 16 개와 224 개로 나누어 센다. 이 항목은 정의를 좌표의 조건으로 하고, 두 격자를 잇는 직교사상을 (4)에 적었다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.4절 Lattices over ℤ, continued, Example 6.20 c), p.81"
    checked: original
    note: "8 의 배수인 n 에서 Dₙ 에 모든 좌표가 ½ 인 벡터를 더한 격자가 짝수 유니모듈러 격자라고 말하고, n = 8 일 때의 것을 E₈ 이라 부른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
내적과 노름은 [[standard-inner-product|표준내적]]의 것이고 $e_1, \dots, e_8$은 $\mathbb{R}^8$의 [[standard-basis|표준기저]]이다. 격자, 여부피, $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]], 짝수 격자와 유니모듈러 격자는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]], $\mathfrak{L}(\mathrm{D}_8)$은 [[root-lattices-a-and-d|근 격자]]의 것이다. $s = \frac{1}{2}(e_1 + \cdots + e_8)$로 둔다.

**격자 $\mathfrak{L}(\mathrm{E}_8)$.** 다음 두 조건을 만족하는 $x \in \mathbb{R}^8$ 전체의 집합을 $\mathfrak{L}(\mathrm{E}_8)$로 쓴다.

- 좌표가 모두 정수이거나, 모두 정수에 $\frac{1}{2}$을 더한 수이다.
- 좌표의 합 $x_1 + \cdots + x_8$은 짝수이다.

이것은 [[exceptional-root-systems|예외형 근계]]의 (1)에서 $Q_8$로 쓴 집합이다. 아래 (1)에 의해 $\mathbb{R}^8$의 격자이고, $\mathrm{E}_8$형의 **근 격자**라 한다.

다음이 성립한다.

1. (짝수 유니모듈러 격자)
   $$
   \mathfrak{L}(\mathrm{E}_8) = \mathfrak{L}(\mathrm{D}_8) \cup \bigl(s + \mathfrak{L}(\mathrm{D}_8)\bigr)
   $$
   이고 오른쪽의 두 집합은 서로소이다. $\mathfrak{L}(\mathrm{E}_8)$은 $\mathbb{R}^8$의 격자이고 $[\mathfrak{L}(\mathrm{E}_8) : \mathfrak{L}(\mathrm{D}_8)] = 2$이다. $\mathfrak{L}(\mathrm{E}_8)$은 짝수 격자이면서 유니모듈러 격자이다. 따라서 여부피는 $1$이고 $\mathfrak{L}(\mathrm{E}_8)^{*} = \mathfrak{L}(\mathrm{E}_8)$이다.
2. (가장 짧은 원소) $0$이 아닌 $x \in \mathfrak{L}(\mathrm{E}_8)$에서 $\lVert x \rVert^2$의 최솟값은 $2$이고, $\lVert x \rVert^2 = 2$인 원소 전체는 근계 $\Phi(\mathrm{E}_8)$이다. 그 개수는 $240$이다.
3. ($\mathbb{Z}$-기저) 예외형 근계의 (1)의 밑
   $$
   \begin{aligned}
   \alpha_1 &= \tfrac{1}{2}(e_1 - e_2 - \cdots - e_7 + e_8), \\
   \alpha_2 &= e_7 + e_8, \\
   \alpha_i &= e_{10-i} - e_{11-i} \quad (3 \le i \le 8)
   \end{aligned}
   $$
   은 $\mathfrak{L}(\mathrm{E}_8)$의 $\mathbb{Z}$-기저이다.
4. (구성 A) $\mathcal{H}_8$이 [[doubly-even-self-dual-codes|확장 해밍 부호]]이고 $\mathfrak{L}_{\mathcal{H}_8}$이 거기서 [[construction-a|구성 A]]로 만든 격자라 하자. $x \in \mathbb{R}^8$에
   $$
   \begin{aligned}
   T(x) = \tfrac{1}{\sqrt{2}}(&x_1 + x_2,\ x_1 - x_2, \\
   &x_3 + x_4,\ x_5 + x_6, \\
   &x_7 - x_8,\ x_7 + x_8, \\
   &x_5 - x_6,\ x_3 - x_4)
   \end{aligned}
   $$
   를 대응시키는 $T$는 직교행렬이 정하는 선형사상이고 $T(\mathfrak{L}(\mathrm{E}_8)) = \mathfrak{L}_{\mathcal{H}_8}$이다. 따라서 $\mathfrak{L}(\mathrm{E}_8)$과 $\mathfrak{L}_{\mathcal{H}_8}$은 등거리 동치이다.
:::

:::english
The inner product and the norm are the standard ones and $e_1, \dots, e_8$ is the standard basis of $\mathbb{R}^8$. Lattices, covolumes, $\mathbb{Z}$-bases, isometric lattices, even and unimodular lattices and the root lattice $\mathfrak{L}(\mathrm{D}_8)$ are as in the corresponding entries. Put $s = \frac{1}{2}(e_1 + \cdots + e_8)$.

**The lattice $\mathfrak{L}(\mathrm{E}_8)$.** Write $\mathfrak{L}(\mathrm{E}_8)$ for the set of all $x \in \mathbb{R}^8$ satisfying the following two conditions.

- The coordinates are all integers, or they are all integers plus $\frac{1}{2}$.
- The sum $x_1 + \cdots + x_8$ of the coordinates is even.

This is the set written $Q_8$ in (1) of the entry on exceptional root systems. By (1) below it is a lattice in $\mathbb{R}^8$, called the **root lattice** of type $\mathrm{E}_8$.

The following hold.

1. (Even unimodular lattice)
   $$
   \mathfrak{L}(\mathrm{E}_8) = \mathfrak{L}(\mathrm{D}_8) \cup \bigl(s + \mathfrak{L}(\mathrm{D}_8)\bigr)
   $$
   and the two sets on the right are disjoint. $\mathfrak{L}(\mathrm{E}_8)$ is a lattice in $\mathbb{R}^8$ and $[\mathfrak{L}(\mathrm{E}_8) : \mathfrak{L}(\mathrm{D}_8)] = 2$. $\mathfrak{L}(\mathrm{E}_8)$ is both even and unimodular. Hence its covolume is $1$ and $\mathfrak{L}(\mathrm{E}_8)^{*} = \mathfrak{L}(\mathrm{E}_8)$.
2. (Shortest elements) The minimum of $\lVert x \rVert^2$ over nonzero $x \in \mathfrak{L}(\mathrm{E}_8)$ is $2$, and the set of elements with $\lVert x \rVert^2 = 2$ is the root system $\Phi(\mathrm{E}_8)$. It has $240$ elements.
3. ($\mathbb{Z}$-basis) The base
   $$
   \begin{aligned}
   \alpha_1 &= \tfrac{1}{2}(e_1 - e_2 - \cdots - e_7 + e_8), \\
   \alpha_2 &= e_7 + e_8, \\
   \alpha_i &= e_{10-i} - e_{11-i} \quad (3 \le i \le 8)
   \end{aligned}
   $$
   of (1) of the entry on exceptional root systems is a $\mathbb{Z}$-basis of $\mathfrak{L}(\mathrm{E}_8)$.
4. (Construction A) Let $\mathcal{H}_8$ be the extended Hamming code and $\mathfrak{L}_{\mathcal{H}_8}$ the lattice obtained from it by Construction A. The map $T$ sending $x \in \mathbb{R}^8$ to
   $$
   \begin{aligned}
   T(x) = \tfrac{1}{\sqrt{2}}(&x_1 + x_2,\ x_1 - x_2, \\
   &x_3 + x_4,\ x_5 + x_6, \\
   &x_7 - x_8,\ x_7 + x_8, \\
   &x_5 - x_6,\ x_3 - x_4)
   \end{aligned}
   $$
   is the linear map of an orthogonal matrix, and $T(\mathfrak{L}(\mathrm{E}_8)) = \mathfrak{L}_{\mathcal{H}_8}$. Hence $\mathfrak{L}(\mathrm{E}_8)$ and $\mathfrak{L}_{\mathcal{H}_8}$ are isometric.
:::

## 직관

$\mathfrak{L}(\mathrm{D}_n)$은 체스판에서 한 가지 색의 칸만 고른 것과 같은 격자입니다. 이 격자의 점에서 멀리 떨어진 자리 가운데 하나가 모든 좌표가 $\frac{1}{2}$인 점 $s$이고, 원점에서 $s$까지의 거리의 제곱은 $n/4$입니다. 차원이 커질수록 $s$는 격자점에서 멀어집니다. $n = 8$이 되면 그 거리가 $\sqrt{2}$, 곧 $\mathfrak{L}(\mathrm{D}_8)$의 가장 짧은 벡터의 길이와 꼭 같아집니다.

그래서 $\mathfrak{L}(\mathrm{D}_8)$을 $s$만큼 옮긴 복사본을 하나 더 끼워 넣어도 점 사이의 가장 짧은 거리가 줄지 않습니다. 점은 두 배로 빽빽해지므로 여부피는 $2$에서 $1$로 줄어듭니다. 합친 집합이 다시 격자인 것은 $2s$가 $\mathfrak{L}(\mathrm{D}_8)$의 원소이기 때문입니다.

(4)는 같은 격자가 부호에서도 나온다는 것입니다. 정수에 $\frac{1}{2}$을 더한 수를 반정수라 부릅시다. 좌표를 두 개씩 짝지어 $45$도씩 돌리거나 뒤집으면, "좌표가 모두 정수이거나 모두 반정수"라는 조건이 "$\sqrt{2}$배 한 좌표의 홀짝이 부호어"라는 조건으로 바뀝니다. 240개의 가장 짧은 벡터는 앞의 눈으로 보면 $112 + 128$개이고 뒤의 눈으로 보면 $16 + 16 \cdot 14$개입니다.

## 증명

:::idea
좌표의 조건을 $\mathfrak{L}(\mathrm{D}_8)$의 두 복사본으로 적고 여부피를 지표로 셉니다. (3)과 (4)에서는 한쪽 포함만 보이고 여부피가 같다는 것으로 끝냅니다.
:::

:::hint
$x$의 좌표가 모두 반정수이면 $x - s$는 정수점입니다. 그 좌표의 합은 얼마입니까?
:::

:::hint
$x \in \mathfrak{L}(\mathrm{D}_8)$에서 $\lVert s + x \rVert^2$을 펼치면 $\langle 2s, x \rangle$가 나옵니다. 이것이 짝수인 까닭은 무엇입니까?
:::

:::hint
(4)에서는 $\mathfrak{L}(\mathrm{D}_8)$의 원소와 $s$만 옮겨 보면 됩니다. $\sqrt{2}\,T(x)$의 좌표의 홀짝을 $x_1 + x_2$, $x_3 + x_4$, $x_5 + x_6$, $x_7 + x_8$로 적어 보십시오.
:::

:::proof
**1의 증명.** 좌표가 모두 정수이고 합이 짝수인 점 전체가 $\mathfrak{L}(\mathrm{D}_8)$이다. $x$의 좌표가 모두 정수에 $\frac{1}{2}$을 더한 수이면 $x - s$는 정수점이고 좌표의 합은 $x_1 + \cdots + x_8 - 4$이므로, $x \in \mathfrak{L}(\mathrm{E}_8)$인 것은 정확히 $x - s \in \mathfrak{L}(\mathrm{D}_8)$일 때이다. 따라서 등식이 성립하고, $s + \mathfrak{L}(\mathrm{D}_8)$의 원소의 좌표는 정수가 아니므로 두 집합은 서로소이다.

$\mathfrak{L}(\mathrm{D}_8)$은 부분군이고 $2s = (1, \dots, 1)$의 좌표의 합은 $8$이므로 $2s \in \mathfrak{L}(\mathrm{D}_8)$이다. 그래서 $s + \mathfrak{L}(\mathrm{D}_8)$의 두 원소의 합과 차는 $\mathfrak{L}(\mathrm{D}_8)$에, $s + \mathfrak{L}(\mathrm{D}_8)$의 원소와 $\mathfrak{L}(\mathrm{D}_8)$의 원소의 합과 차는 $\pm s + \mathfrak{L}(\mathrm{D}_8) = s + \mathfrak{L}(\mathrm{D}_8)$에 든다. 곧 $\mathfrak{L}(\mathrm{E}_8)$은 $\mathbb{R}^8$의 부분군이고, $\mathfrak{L}(\mathrm{D}_8)$의 [[left-coset|잉여류]] 두 개의 합집합이므로 지표는 $2$이다.

[[root-lattices-a-and-d|근 격자]]의 (4)에 의해 $\mathfrak{L}(\mathrm{E}_8) \subseteq \mathfrak{L}(\mathrm{D}_8)^{*}$이고 $[\mathfrak{L}(\mathrm{D}_8)^{*} : \mathfrak{L}(\mathrm{D}_8)] = 4$이다. $\mathfrak{L}(\mathrm{E}_8)$은 $\mathfrak{L}(\mathrm{D}_8)$을 포함하므로 격자 $\mathfrak{L}(\mathrm{D}_8)^{*}$에서 지표가 유한하고, [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 격자이다. 같은 (i)과 근 격자의 (2)에 의해
$$
2 = \operatorname{covol}(\mathfrak{L}(\mathrm{D}_8)) = 2\operatorname{covol}(\mathfrak{L}(\mathrm{E}_8))
$$
이므로 여부피는 $1$이다.

$x \in \mathfrak{L}(\mathrm{D}_8)$이면 근 격자의 (3)에 의해 $\lVert x \rVert^2$은 짝수이다. 또
$$
\begin{aligned}
&\lVert s + x \rVert^2 \\
&\quad = \lVert s \rVert^2 + 2\langle s, x \rangle + \lVert x \rVert^2 \\
&\quad = 2 + (x_1 + \cdots + x_8) + \lVert x \rVert^2
\end{aligned}
$$
이고 세 항이 모두 짝수이다. 따라서 $\mathfrak{L}(\mathrm{E}_8)$은 짝수 격자이다. 짝수 격자는 정수 격자이므로([[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (1)의 (ii)) 여부피가 $1$인 $\mathfrak{L}(\mathrm{E}_8)$은 유니모듈러 격자이고, 같은 항목의 (2)의 (ii)에 의해 쌍대 격자와 같다.

**2의 증명.** $x \ne 0$이면 $\lVert x \rVert^2$은 양수인 짝수이므로 $2$ 이상이다. $\lVert x \rVert^2 = 2$인 $x \in \mathfrak{L}(\mathrm{E}_8)$ 전체는 [[exceptional-root-systems|예외형 근계]]의 (1)에서 정한 $\Phi(\mathrm{E}_8)$이고 원소는 $240$개이다.

**3의 증명.** $\alpha_1$의 좌표는 모두 $\frac{1}{2}$이나 $-\frac{1}{2}$이고 합은 $\frac{1}{2}(2 - 6) = -2$이다. $\alpha_2, \dots, \alpha_8$의 좌표는 정수이고 합은 $2$나 $0$이다. 따라서 여덟 벡터는 $\mathfrak{L}(\mathrm{E}_8)$의 원소이다. $k$번째 열이 $\alpha_k$인 $8 \times 8$ 행렬을 $B$라 하자. $\alpha_2, \dots, \alpha_8$의 첫째 좌표는 $0$이므로 $B$의 첫째 행은 $(\frac{1}{2}, 0, \dots, 0)$이고, [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (3)에 의해 $\det B = \frac{1}{2}\det B'$이다. $B'$은 $\alpha_2, \dots, \alpha_8$의 둘째부터 여덟째까지의 좌표를 열로 갖는 $7 \times 7$ 행렬이다.

$B'$의 열은 $\mathbb{R}^7$의 표준기저 $e'_1, \dots, e'_7$으로 적으면 $e'_i - e'_{i+1}$($1 \le i \le 6$)과 $e'_6 + e'_7$을 순서를 바꾸어 늘어놓은 것이다. 근 격자의 (1)에 의해 이것은 $\mathfrak{L}(\mathrm{D}_7)$의 $\mathbb{Z}$-기저이므로 (2)에 의해 $|\det B'| = 2$이다. 따라서 $|\det B| = 1$이다. ℝⁿ 의 격자의 (1)의 (iii)에 의해 $T_B(\mathbb{Z}^8)$은 $\alpha_1, \dots, \alpha_8$을 $\mathbb{Z}$-기저로 갖는 여부피가 $1$인 격자이고 $\mathfrak{L}(\mathrm{E}_8)$의 부분군이다. 여부피가 같으므로 같은 항목의 (2)의 (ii)에 의해 둘은 같다.

**4의 증명.** $T$의 행렬의 여덟 행은 $\frac{1}{\sqrt{2}}(e_1 + e_2)$, $\frac{1}{\sqrt{2}}(e_1 - e_2)$, $\frac{1}{\sqrt{2}}(e_3 + e_4)$, … 이다. 노름은 모두 $1$이고, 서로 다른 두 행은 $0$이 아닌 좌표의 자리가 겹치지 않거나 $\frac{1}{\sqrt{2}}(e_i + e_{i+1})$과 $\frac{1}{\sqrt{2}}(e_i - e_{i+1})$이므로 직교한다. 따라서 이 행렬은 [[orthogonal-matrix|직교행렬]]이다.

$x \in \mathfrak{L}(\mathrm{D}_8)$이라 하자. $\sqrt{2}\,T(x)$의 좌표는 정수이고, $x_i - x_{i+1}$과 $x_i + x_{i+1}$의 홀짝은 같다. $\mathbb{Z}_2$에서 $p = [x_1 + x_2]$, $q = [x_3 + x_4]$, $r = [x_5 + x_6]$, $t = [x_7 + x_8]$로 두면 $\sqrt{2}\,T(x)$의 좌표의 법 $2$의 동치류는 차례로
$$
(p, p, q, r, t, t, r, q)
$$
이고, $x_1 + \cdots + x_8$이 짝수이므로 $p + q + r + t = [0]$, 곧 $p = q + r + t$이다. [[doubly-even-self-dual-codes|확장 해밍 부호]]의 (5)의 네 등식은 이 단어에서
$$
\begin{aligned}
p &= q + t + r, & p &= q + t + r, \\
r &= t + t + r, & q &= q + t + t
\end{aligned}
$$
가 되고, $t + t = [0]$이므로 모두 성립한다. 따라서 $T(x) \in \mathfrak{L}_{\mathcal{H}_8}$이다. 또
$$
\sqrt{2}\,T(s) = (1, 0, 1, 1, 0, 1, 0, 0)
$$
이고 네 등식은 $1 = 1 + 0 + 0$, $0 = 1 + 1 + 0$, $1 = 0 + 1 + 0$, $0 = 1 + 0 + 1$이 되어 $\mathbb{Z}_2$에서 모두 성립한다. 따라서 $T(s) \in \mathfrak{L}_{\mathcal{H}_8}$이다. $\mathfrak{L}_{\mathcal{H}_8}$은 부분군이므로 (1)에 의해 $T(\mathfrak{L}(\mathrm{E}_8)) \subseteq \mathfrak{L}_{\mathcal{H}_8}$이다.

$\mathcal{H}_8$의 차원은 $4$이므로 [[construction-a|구성 A]]의 (1)에 의해 $\mathfrak{L}_{\mathcal{H}_8}$의 여부피는 $(\sqrt{2})^8 / 2^4 = 1$이다. 직교행렬이 정하는 $T$로 옮긴 격자의 여부피는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (4)의 (iii)과 (v)에 의해 $\operatorname{covol}(\mathfrak{L}(\mathrm{E}_8)) = 1$이다. ℝⁿ 의 격자의 (2)의 (ii)에 의해 두 격자는 같다.
:::

## 예시와 반례

:::example[가장 짧은 원소 둘을 옮겨 보기]
$T(e_1 + e_2) = \frac{1}{\sqrt{2}}(2, 0, \dots, 0) = \sqrt{2}\,e_1$입니다. 이것은 구성 A에서 부호어 $0$이 주는 가장 짧은 벡터입니다. $T(s) = \frac{1}{\sqrt{2}}(1, 0, 1, 1, 0, 1, 0, 0)$은 무게가 $4$인 부호어 $10110100$에서 온 벡터입니다. 두 벡터의 노름의 제곱은 모두 $2$입니다.
:::

:::example[노름의 제곱이 4 인 원소]
$2e_1$, $e_1 + e_2 + e_3 + e_4$, $\frac{1}{2}(3, 1, 1, 1, 1, 1, 1, -1)$은 모두 $\mathfrak{L}(\mathrm{E}_8)$의 원소이고 노름의 제곱은 $4$입니다. 셋째 벡터의 좌표의 합은 $\frac{1}{2}(3 + 6 - 1) = 4$이고 노름의 제곱은 $\frac{1}{4}(9 + 7) = 4$입니다.
:::

:::counterexample[좌표의 합의 조건을 빼면]
좌표가 모두 정수이거나 모두 반정수인 점 전체는 $\mathbb{Z}^8 \cup (s + \mathbb{Z}^8)$이고, [[root-lattices-a-and-d|근 격자]]의 (4)에 의해 $\mathfrak{L}(\mathrm{D}_8)$의 쌍대 격자입니다. 여부피는 $\frac{1}{2}$이므로 정수 격자가 아닙니다. 실제로 $\langle e_1, s \rangle = \frac{1}{2}$입니다.
:::

:::counterexample[같은 방법이 차원 4 에서는 짝수 격자를 주지 않는다]
$s' = \frac{1}{2}(e_1 + e_2 + e_3 + e_4)$로 두면 $2s' = (1, 1, 1, 1)$의 좌표의 합은 $4$이므로 $\mathfrak{L}(\mathrm{D}_4) \cup (s' + \mathfrak{L}(\mathrm{D}_4))$는 부분군입니다. 그러나 $\lVert s' \rVert^2 = 1$이므로 짝수 격자가 아닙니다.
:::

## 확인 질문

:::check[$x$가 $\mathbb{R}^8$의 점이고 모든 $\alpha \in \Phi(\mathrm{E}_8)$에서 $\langle x, \alpha \rangle$가 정수이면 $x \in \mathfrak{L}(\mathrm{E}_8)$인가?]
그렇습니다. (3)에 의해 $\Phi(\mathrm{E}_8)$의 원소 여덟 개가 $\mathbb{Z}$-기저이므로, $x$와 $\mathfrak{L}(\mathrm{E}_8)$의 모든 원소의 내적이 정수입니다. 곧 $x \in \mathfrak{L}(\mathrm{E}_8)^{*}$이고, (1)에 의해 이 쌍대 격자는 $\mathfrak{L}(\mathrm{E}_8)$ 자신입니다.
:::

:::check[$\frac{1}{2}(1, 1, 1, 1, 1, 1, 1, -1)$은 $\mathfrak{L}(\mathrm{E}_8)$의 원소인가?]
아닙니다. 좌표의 합이 $3$이므로 짝수가 아닙니다. 노름의 제곱은 $2$이지만 $\Phi(\mathrm{E}_8)$에도 들지 않습니다. 음수인 좌표가 짝수 개여야 합니다.
:::
