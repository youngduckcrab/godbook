---
title: 세타 급수가 같은 두 격자
title_en: Two Lattices with the Same Theta Series
aliases: [세타 급수가 같지만 등거리 동치가 아닌 격자, 𝔏(D₁₆)⁺, D16 plus lattice, isospectral lattices, E8 plus E8 and D16 plus]
kind: theorem
field: number-theory
msc: ["11F27", "11H06", "11H55"]
level: undergrad
summary: "차원이 8 의 배수인 근 격자 𝔏(Dₙ) 에 모든 좌표가 ½ 인 벡터만큼 옮긴 복사본을 더하면 짝수 유니모듈러 격자가 된다. 차원 16 에서 이 격자와 𝔏(E₈) 두 개의 직교합은 길이마다 같은 개수의 원소를 갖지만 등거리 동치가 아님을 증명한다."
proof: full
requires: [even-and-odd, divisibility, disjoint-union-count, number-of-elements-is-unique, standard-basis, standard-inner-product, norm-in-inner-product-space, rn-identifications-and-concatenation, orthogonal-map, subgroup, left-coset, lagrange-theorem, classical-root-systems, irreducible-root-system, divisor-power-sums, q-expansion, modular-form, products-of-modular-forms, modular-forms-of-small-weight, q-expansion-of-eisenstein-series, lattice-in-rn, dual-lattice, gram-matrix-of-a-lattice, integral-and-unimodular-lattices, root-lattices-a-and-d, e8-lattice, theta-series-of-a-lattice, theta-series-of-e8]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, p.7"
    checked: original
    note: "차원 16 의 짝수 유니모듈러 격자가 등거리 동치를 빼고 두 개라고 표에 개수만 적는다. 이 항목은 두 격자를 만들어 등거리 동치가 아님을 증명하고, 그 밖에 없다는 것은 다루지 않는다."
  - ref: cohn-packing-coding-ground-states
    loc: "4절 Constructions, p.11–12"
    checked: original
    note: "𝔏(Dₙ) 의 모든 좌표가 ½ 인 구멍과, n = 8 에서 거기에 복사본을 끼워 넣는 것을 다룬다. 이 항목의 (1)은 8 의 배수인 모든 n 에서 같은 일을 한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.4절 Lattices over ℤ, continued, Example 6.20 c), p.81; 8.5절 The global Tamagawa measure, Example 8.35, p.113–114"
    checked: original
    note: "(1)의 격자를 8 의 배수인 n 에서 만들고, n = 16 일 때 그것은 직교합으로 나뉘지 않고 E₈ 두 개의 직교합은 나뉘므로 둘이 등거리 동치가 아니라고 한다. 차원 16 의 짝수 유니모듈러 격자가 이 둘뿐이라는 것은 증명 없이 말한다. 이 항목의 (3)은 노름의 제곱이 2 인 원소들의 내적을 견주어 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 $8$의 배수인 자연수이고 $s = \frac{1}{2}(e_1 + \cdots + e_n)$이다. 근 격자 $\mathfrak{L}(\mathrm{D}_n)$은 [[root-lattices-a-and-d|근 격자]], $\Phi(\mathrm{D}_n)$은 [[classical-root-systems|고전형 근계]], $\mathfrak{L}(\mathrm{E}_8)$은 [[e8-lattice|𝔏(E₈)]], 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 것이다. 짝수 격자, 유니모듈러 격자, 직교합 $\mathfrak{L}_1 \frown \mathfrak{L}_2$는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 것이고, 세타 급수 $\vartheta_{\mathfrak{L}}$과 개수 $a_{\mathfrak{L}}(r)$은 [[theta-series-of-a-lattice|격자의 세타 급수]], 함수 $F_n$은 [[theta-series-of-e8|𝔏(E₈)의 세타 급수]]의 것이다. $\mathbf{E}_8$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], $\sigma_7$은 [[divisor-power-sums|약수의 거듭제곱의 합]]의 것이다.

**격자 $\mathfrak{L}(\mathrm{D}_n)^{+}$.**
$$
\mathfrak{L}(\mathrm{D}_n)^{+} = \mathfrak{L}(\mathrm{D}_n) \cup \bigl(s + \mathfrak{L}(\mathrm{D}_n)\bigr)
$$
으로 둔다.

다음이 성립한다.

1. (짝수 유니모듈러 격자)
   - (i) $\mathfrak{L}(\mathrm{D}_n)^{+}$는 $\mathbb{R}^n$의 격자이고 짝수 격자이면서 유니모듈러 격자이다. 그 세타 급수는 $F_n$이다. $\mathfrak{L}(\mathrm{D}_8)^{+} = \mathfrak{L}(\mathrm{E}_8)$이다.
   - (ii) $n \ge 16$이면 $\lVert x \rVert^2 = 2$인 $x \in \mathfrak{L}(\mathrm{D}_n)^{+}$ 전체는 $\Phi(\mathrm{D}_n)$이고 그 개수는 $2n(n - 1)$이다.
2. (같은 세타 급수) $\mathbb{R}^{16}$의 두 격자 $\mathfrak{L}(\mathrm{D}_{16})^{+}$와 $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$은 모두 짝수 격자이면서 유니모듈러 격자이고, 두 세타 급수는 모두 $\mathbf{E}_8$이다. 따라서 두 격자 모두에서, 자연수 $m$마다 $\lVert x \rVert^2 = 2m$인 원소는 $480\,\sigma_7(m)$개이다.
3. (등거리 동치가 아니다) $\mathfrak{L}(\mathrm{D}_{16})^{+}$와 $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$은 등거리 동치가 아니다.
:::

:::english
$n$ is a natural number divisible by $8$ and $s = \frac{1}{2}(e_1 + \cdots + e_n)$. The root lattice $\mathfrak{L}(\mathrm{D}_n)$, the root system $\Phi(\mathrm{D}_n)$, the lattice $\mathfrak{L}(\mathrm{E}_8)$ and isometric lattices are as in the corresponding entries. So are even and unimodular lattices, the orthogonal sum $\mathfrak{L}_1 \frown \mathfrak{L}_2$, the theta series $\vartheta_{\mathfrak{L}}$ and the numbers $a_{\mathfrak{L}}(r)$, and the function $F_n$. The series $\mathbf{E}_8$ and the function $\sigma_7$ are as in the corresponding entries.

**The lattice $\mathfrak{L}(\mathrm{D}_n)^{+}$.** Put
$$
\mathfrak{L}(\mathrm{D}_n)^{+} = \mathfrak{L}(\mathrm{D}_n) \cup \bigl(s + \mathfrak{L}(\mathrm{D}_n)\bigr).
$$

The following hold.

1. (Even unimodular lattices)
   - (i) $\mathfrak{L}(\mathrm{D}_n)^{+}$ is a lattice in $\mathbb{R}^n$ that is both even and unimodular. Its theta series is $F_n$. We have $\mathfrak{L}(\mathrm{D}_8)^{+} = \mathfrak{L}(\mathrm{E}_8)$.
   - (ii) If $n \ge 16$, the set of all $x \in \mathfrak{L}(\mathrm{D}_n)^{+}$ with $\lVert x \rVert^2 = 2$ is $\Phi(\mathrm{D}_n)$, and it has $2n(n - 1)$ elements.
2. (Same theta series) The two lattices $\mathfrak{L}(\mathrm{D}_{16})^{+}$ and $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$ in $\mathbb{R}^{16}$ are both even and unimodular, and both theta series are $\mathbf{E}_8$. Hence in each of the two lattices there are exactly $480\,\sigma_7(m)$ elements with $\lVert x \rVert^2 = 2m$ for every natural number $m$.
3. (Not isometric) $\mathfrak{L}(\mathrm{D}_{16})^{+}$ and $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$ are not isometric.
:::

## 직관

길이마다 격자점의 개수를 모두 알면 격자를 알 수 있을까요? 이 정리는 아니라고 답합니다. 차원 $16$의 두 격자는 어떤 길이에서도 점의 개수가 같습니다. 그런데 한 격자를 돌리거나 뒤집어서 다른 격자로 만들 수는 없습니다.

개수가 같은 까닭은 $\mathfrak{L}(\mathrm{E}_8)$ 때와 같습니다. 무게 $8$인 모듈러 형식도 상수배를 빼면 하나뿐이어서, 상수항이 $1$인 두 세타 급수는 저절로 같아집니다.

다른 점은 가장 짧은 벡터들이 서로 놓인 모양에 있습니다. 둘 다 $480$개이지만, $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$에서는 $240$개씩 두 무리로 갈라져 한 무리가 다른 무리와 모두 직교합니다. $\mathfrak{L}(\mathrm{D}_{16})^{+}$에서는 그렇게 가를 수 없습니다. 세타 급수는 길이만 기록하고 각도는 기록하지 않으므로 이 차이를 보지 못합니다.

## 증명

:::idea
(1)은 $\mathfrak{L}(\mathrm{E}_8)$의 증명을 $n$으로 되풀이합니다. (2)는 무게 $8$인 모듈러 형식이 상수항으로 정해진다는 것이고, (3)은 노름의 제곱이 $2$인 원소의 집합이 기약 근계인지를 봅니다.
:::

:::hint
등거리 동치를 주는 직교사상은 노름의 제곱이 $2$인 원소의 집합을 노름의 제곱이 $2$인 원소의 집합으로 보내고, 직교하는 벡터를 직교하는 벡터로 보냅니다.
:::

:::proof
**1의 (i)의 증명.** $n$은 짝수이고 $2s = (1, \dots, 1)$의 좌표의 합은 $n$이므로 $2s \in \mathfrak{L}(\mathrm{D}_n)$이다. 따라서 $s + \mathfrak{L}(\mathrm{D}_n)$의 두 원소의 합과 차는 $\mathfrak{L}(\mathrm{D}_n)$에 들고, $\mathfrak{L}(\mathrm{D}_n)^{+}$는 부분군이다. $s$의 좌표는 정수가 아니므로 $\mathfrak{L}(\mathrm{D}_n)$의 지표는 $2$이다. 근 격자의 (4)에 의해 $\mathfrak{L}(\mathrm{D}_n)^{+}$는 $\mathfrak{L}(\mathrm{D}_n)$이 지표 $4$로 들어 있는 격자 $\mathfrak{L}(\mathrm{D}_n)^{*}$의 부분군이므로, [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 격자이고 여부피는 근 격자의 (2)의 $2$를 지표 $2$로 나눈 $1$이다.

$x \in \mathfrak{L}(\mathrm{D}_n)$이면 $\lVert x \rVert^2$은 근 격자의 (3)에 의해 짝수이고
$$
\begin{aligned}
&\lVert s + x \rVert^2 \\
&\quad = \frac{n}{4} + (x_1 + \cdots + x_n) + \lVert x \rVert^2
\end{aligned}
$$
이다. $n$이 $8$의 배수이므로 $n/4$는 짝수이고 세 항이 모두 짝수이다. 따라서 $\mathfrak{L}(\mathrm{D}_n)^{+}$는 짝수 격자이고, 짝수 격자는 정수 격자이므로 여부피가 $1$인 이 격자는 유니모듈러 격자이다. 세타 급수가 $F_n$이라는 것은 [[theta-series-of-e8|𝔏(E₈)의 세타 급수]]의 (1)이고, $n = 8$일 때의 등식은 [[e8-lattice|𝔏(E₈)]]의 (1)이다.

**1의 (ii)의 증명.** $n \ge 16$이라 하자. $s + \mathfrak{L}(\mathrm{D}_n)$의 원소의 좌표는 정수에 $\frac{1}{2}$을 더한 수이므로 그 제곱은 $\frac{1}{4}$ 이상이고, 노름의 제곱은 $n/4 \ge 4$이다. 따라서 노름의 제곱이 $2$인 원소는 모두 $\mathfrak{L}(\mathrm{D}_n)$에 들고, 근 격자의 (3)에 의해 그 전체는 $\Phi(\mathrm{D}_n)$이며 $2n(n - 1)$개이다.

**2의 증명.** $\mathfrak{L}(\mathrm{D}_{16})^{+}$가 짝수 유니모듈러 격자라는 것은 (1)이고, $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$이 그렇다는 것은 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (4)의 (iii)이다. (1)과 𝔏(E₈)의 세타 급수의 (2)에 의해 $\mathfrak{L}(\mathrm{D}_{16})^{+}$의 세타 급수 $F_{16}$은 $\mathbf{M}_8$의 원소이고 상수항은 $1$이다. [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (3)에 의해 $F_{16} = \mathbf{E}_8$이다. 또 [[theta-series-of-a-lattice|격자의 세타 급수]]의 (5), 𝔏(E₈)의 세타 급수의 (3), 작은 무게의 모듈러 형식의 (6)에 의해
$$
\begin{aligned}
\vartheta_{\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)} &= \vartheta_{\mathfrak{L}(\mathrm{E}_8)}^2 \\
&= \mathbf{E}_4^2 = \mathbf{E}_8
\end{aligned}
$$
이다. $m \ge 1$일 때 $\mathbf{E}_8$의 $q$-전개의 $m$번째 계수는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)에 의해 $480\,\sigma_7(m)$이고, 격자의 세타 급수의 (3)에 의해 이것이 $\lVert x \rVert^2 = 2m$인 원소의 개수이다.

**3의 증명.** $\mathfrak{M} = \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$이라 하고 $T(\mathfrak{M}) = \mathfrak{L}(\mathrm{D}_{16})^{+}$인 직교사상 $T : \mathbb{R}^{16} \to \mathbb{R}^{16}$이 있다고 하자.

$x, y \in \mathfrak{L}(\mathrm{E}_8)$이고 $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2 = 2$라 하자. 두 항은 $0$ 이상인 짝수이므로 하나는 $2$이고 다른 하나는 $0$이다. 따라서 노름의 제곱이 $2$인 $\mathfrak{M}$의 원소 전체는
$$
\begin{aligned}
S_1 &= \{x \frown 0 : x \in \Phi(\mathrm{E}_8)\}, \\
S_2 &= \{0 \frown y : y \in \Phi(\mathrm{E}_8)\}
\end{aligned}
$$
의 합집합이다. $S_1$과 $S_2$는 공집합이 아니고 $\langle x \frown 0, 0 \frown y \rangle = 0$이므로 서로 직교한다.

$T$는 노름을 보존하는 전단사이므로 (1)의 (ii)에 의해 $\Phi(\mathrm{D}_{16}) = T(S_1) \cup T(S_2)$이다. $T$는 내적을 보존하므로 $T(S_1)$과 $T(S_2)$는 공집합이 아니고 서로 직교한다. 그러면 [[irreducible-root-system|기약 근계]]의 정의에 의해 $\Phi(\mathrm{D}_{16})$은 기약이 아니다. 그런데 [[classical-root-systems|고전형 근계]]의 (3)에 의해 $\Phi(\mathrm{D}_{16})$은 기약이다. 모순이므로 두 격자는 등거리 동치가 아니다.
:::

## 예시와 반례

:::example[처음 두 개수를 두 격자에서 확인하기]
노름의 제곱이 $2$인 원소는 $\mathfrak{L}(\mathrm{D}_{16})^{+}$에서 $2 \cdot 16 \cdot 15 = 480$개, $\mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$에서 $240 + 240 = 480$개입니다. 노름의 제곱이 $4$인 원소는 뒤의 격자에서 $2160 + 240^2 + 2160 = 61920$개이고, $480\,\sigma_7(2) = 480 \cdot 129 = 61920$과 맞습니다.
:::

:::example[앞의 격자에서 노름의 제곱이 $4$인 원소]
정수 좌표인 것은 $\pm 2e_i$의 $32$개와 좌표 넷이 $\pm 1$인 $1820 \cdot 16 = 29120$개입니다. 정수에 $\frac{1}{2}$을 더한 수가 좌표인 것은 모든 좌표가 $\pm\frac{1}{2}$인 $2^{15} = 32768$개입니다. 합은 $61920$입니다.
:::

:::counterexample[$n$이 $4$의 배수이기만 하면]
$n = 12$이면 $2s \in \mathfrak{L}(\mathrm{D}_{12})$이므로 $\mathfrak{L}(\mathrm{D}_{12}) \cup (s + \mathfrak{L}(\mathrm{D}_{12}))$는 부분군이고 여부피는 $1$입니다. 그러나 $\lVert s \rVert^2 = 3$은 홀수이므로 짝수 격자가 아닙니다.
:::

## 확인 질문

:::check[$n \ge 16$일 때 $\Phi(\mathrm{D}_n)$이 생성하는 부분군은 $\mathfrak{L}(\mathrm{D}_n)^{+}$ 전체인가?]
아닙니다. $\Phi(\mathrm{D}_n)$의 원소는 모두 정수 좌표를 가지므로 이들이 생성하는 부분군은 $\mathfrak{L}(\mathrm{D}_n)$에 포함되고 $s$는 들지 않습니다. 그래서 $n \ge 16$인 $\mathfrak{L}(\mathrm{D}_n)^{+}$는 노름의 제곱이 $2$인 원소로 생성되지 않습니다. $n = 8$에서는 $\Phi(\mathrm{E}_8)$이 $\mathfrak{L}(\mathrm{E}_8)$을 생성합니다.
:::

:::check[두 격자가 등거리 동치가 아님을 노름의 제곱이 $2$인 원소의 개수만으로 보일 수 있는가?]
없습니다. 개수는 둘 다 $480$입니다. (2)에 의해 다른 어떤 길이에서도 개수로는 구별되지 않습니다. 그래서 (3)의 증명은 개수가 아니라 직교 관계를 봅니다.
:::
