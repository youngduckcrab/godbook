---
title: "구성 A: 이진 부호에서 만든 격자"
title_en: "Construction A: Lattices from Binary Codes"
aliases: [구성 A, 부호에서 만든 격자, Construction A, lifting construction, lattices from codes]
kind: theorem
field: number-theory
msc: ["11H71", "94B05"]
level: undergrad
summary: "이진 선형 부호의 부호어로 줄어드는 정수점을 모아 √2 로 나누면 격자가 된다. 그 여부피를 구하고, 쌍대 부호가 쌍대 격자를 준다는 것, 자기 쌍대 부호는 유니모듈러 격자를, 이중 짝수 부호는 짝수 격자를 준다는 것, 가장 짧은 벡터가 무게가 가장 작은 부호어에서 온다는 것을 증명한다."
proof: full
requires: [even-and-odd, divisibility, congruence-modulo-n, integers-modulo-n, square-root-exists, real-function-space, matrix, matrix-of-a-linear-map, determinant, standard-basis, standard-inner-product, norm-in-inner-product-space, number-of-elements-is-unique, number-of-functions, subgroup, quotient-group, group-homomorphism, homomorphism-kernel-and-image, canonical-homomorphism, first-isomorphism-theorem, lagrange-theorem, vector-space-over-a-field, block-code-and-minimum-distance, minimum-distance-of-linear-code, hamming-weight, linear-code, standard-bilinear-form-on-fn, dual-code, doubly-even-self-dual-codes, lattice-in-rn, dual-lattice, integral-and-unimodular-lattices, root-lattices-a-and-d]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.2절 The E8 Lattice, p.4–5"
    checked: original
    note: "길이 8 의 부호 하나에 이 구성을 쓰고 Construction A 라 부른다. √2ℤ⁸ 과 견주어 여부피가 1 임을 보이고, 가장 짧은 벡터를 부호어의 무게로 센다. 이중 짝수인 자기 쌍대 부호에서는 언제나 짝수 유니모듈러 격자가 나온다고 증명 없이 말한다. 이 항목은 모든 이진 선형 부호에서 말하고 (2)–(5)를 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $C$는 길이 $n$인 이진 [[linear-code|선형 부호]]이며 $k$는 그 차원이다. 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]], 쌍대 부호 $C^\perp$와 자기 쌍대 부호는 [[dual-code|쌍대 부호]], 이중 짝수 부호는 [[doubly-even-self-dual-codes|이중 짝수 부호]]의 것이다. 격자와 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자]], 쌍대 격자 $\mathfrak{L}^{*}$는 [[dual-lattice|쌍대 격자]], 정수 격자, 짝수 격자, 유니모듈러 격자는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 것이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. $x \in \mathbb{Z}^n$에 대하여 좌표마다 법 $2$의 동치류를 잡은 것을
$$
\rho(x) = ([x_1], \dots, [x_n]) \in \mathbb{Z}_2^n
$$
으로 쓴다.

**구성 A.** $\mathbb{R}^n$의 부분집합
$$
\mathfrak{L}_C = \Bigl\{\tfrac{1}{\sqrt{2}}\,x : x \in \mathbb{Z}^n,\ \rho(x) \in C\Bigr\}
$$
를 $C$에서 **구성 A**(Construction A)로 만든 격자라 한다. 아래 (1)에 의해 이것은 $\mathbb{R}^n$의 격자이다.

다음이 성립한다. $D$도 길이 $n$인 이진 선형 부호이다.

1. (격자와 여부피) $\mathfrak{L}_C$는 $\mathbb{R}^n$의 격자이고 $\sqrt{2}\,\mathbb{Z}^n = \{\sqrt{2}\,x : x \in \mathbb{Z}^n\}$을 포함한다. $\mathfrak{L}_C$에서 $\sqrt{2}\,\mathbb{Z}^n$의 지표는 $2^k$이고
   $$
   \operatorname{covol}(\mathfrak{L}_C) = \frac{(\sqrt{2})^n}{2^k}
   $$
   이다. $\mathfrak{L}_C \subseteq \mathfrak{L}_D$인 것은 정확히 $C \subseteq D$일 때이고, $\mathfrak{L}_C = \mathfrak{L}_D$인 것은 정확히 $C = D$일 때이다.
2. (쌍대) $(\mathfrak{L}_C)^{*} = \mathfrak{L}_{C^\perp}$이다.
3. (정수 격자와 유니모듈러 격자) $\mathfrak{L}_C$가 정수 격자인 것은 정확히 $C \subseteq C^\perp$일 때이고, 유니모듈러 격자인 것은 정확히 $C$가 자기 쌍대 부호일 때이다.
4. (짝수 격자) $\mathfrak{L}_C$가 짝수 격자인 것은 정확히 $C$가 이중 짝수 부호일 때이다. 따라서 $\mathfrak{L}_C$가 짝수 격자이면서 유니모듈러 격자인 것은 정확히 $C$가 이중 짝수인 자기 쌍대 부호일 때이다.
5. (짧은 벡터)
   - (i) $c \in C$이고 $c \ne 0$이면, $\rho(x) = c$인 $x \in \mathbb{Z}^n$에서 $\lVert \frac{1}{\sqrt{2}}x \rVert^2$의 최솟값은 $\operatorname{wt}(c)/2$이고, 최솟값이 되는 $x$는 $2^{\operatorname{wt}(c)}$개이다.
   - (ii) $\mathfrak{L}_C$의 $0$이 아닌 원소의 노름의 제곱의 최솟값은, $C \ne \{0\}$이고 $d$가 $C$의 최소 거리이면 $2$와 $d/2$ 가운데 크지 않은 것이고, $C = \{0\}$이면 $2$이다.
   - (iii) $C$의 부호어 가운데 해밍 무게가 $4$인 것이 $A_4$개이면, $\lVert y \rVert^2 = 2$인 $y \in \mathfrak{L}_C$는 $2n + 16A_4$개이다. $A_4 = 0$이면 그것은 $\sqrt{2}\,e_i$와 $-\sqrt{2}\,e_i$($1 \le i \le n$)뿐이다.
:::

:::english
$n$ is a natural number, $C$ is a binary linear code of length $n$ and $k$ is its dimension. The Hamming weight $\operatorname{wt}$, the dual code $C^\perp$, self-dual codes and doubly even codes are as in the corresponding entries, and so are lattices in $\mathbb{R}^n$, the covolume $\operatorname{covol}$, the dual lattice $\mathfrak{L}^{*}$, and integral, even and unimodular lattices. $e_1, \dots, e_n$ is the standard basis. For $x \in \mathbb{Z}^n$ write
$$
\rho(x) = ([x_1], \dots, [x_n]) \in \mathbb{Z}_2^n
$$
for the coordinatewise residue class modulo $2$.

**Construction A.** The subset
$$
\mathfrak{L}_C = \Bigl\{\tfrac{1}{\sqrt{2}}\,x : x \in \mathbb{Z}^n,\ \rho(x) \in C\Bigr\}
$$
of $\mathbb{R}^n$ is the lattice obtained from $C$ by **Construction A**. By (1) below it is a lattice in $\mathbb{R}^n$.

The following hold, where $D$ is another binary linear code of length $n$.

1. (Lattice and covolume) $\mathfrak{L}_C$ is a lattice in $\mathbb{R}^n$ and contains $\sqrt{2}\,\mathbb{Z}^n = \{\sqrt{2}\,x : x \in \mathbb{Z}^n\}$. The index of $\sqrt{2}\,\mathbb{Z}^n$ in $\mathfrak{L}_C$ is $2^k$ and
   $$
   \operatorname{covol}(\mathfrak{L}_C) = \frac{(\sqrt{2})^n}{2^k}.
   $$
   $\mathfrak{L}_C \subseteq \mathfrak{L}_D$ if and only if $C \subseteq D$, and $\mathfrak{L}_C = \mathfrak{L}_D$ if and only if $C = D$.
2. (Dual) $(\mathfrak{L}_C)^{*} = \mathfrak{L}_{C^\perp}$.
3. (Integral and unimodular) $\mathfrak{L}_C$ is integral if and only if $C \subseteq C^\perp$, and it is unimodular if and only if $C$ is self-dual.
4. (Even) $\mathfrak{L}_C$ is even if and only if $C$ is doubly even. Hence $\mathfrak{L}_C$ is both even and unimodular if and only if $C$ is doubly even and self-dual.
5. (Short vectors)
   - (i) If $c \in C$ and $c \ne 0$, then the minimum of $\lVert \frac{1}{\sqrt{2}}x \rVert^2$ over the $x \in \mathbb{Z}^n$ with $\rho(x) = c$ is $\operatorname{wt}(c)/2$, and it is attained by exactly $2^{\operatorname{wt}(c)}$ such $x$.
   - (ii) The minimum of the squared norms of the nonzero elements of $\mathfrak{L}_C$ is the smaller of $2$ and $d/2$ if $C \ne \{0\}$ and $d$ is the minimum distance of $C$, and it is $2$ if $C = \{0\}$.
   - (iii) If $C$ has $A_4$ codewords of Hamming weight $4$, then exactly $2n + 16A_4$ elements $y \in \mathfrak{L}_C$ satisfy $\lVert y \rVert^2 = 2$. If $A_4 = 0$, these are just $\sqrt{2}\,e_i$ and $-\sqrt{2}\,e_i$ for $1 \le i \le n$.
:::

## 직관

부호는 $0$과 $1$로 된 단어의 모임이고 격자는 공간의 점의 모임입니다. 구성 A는 정수점을 홀짝의 무늬로 분류한 다음, 무늬가 부호어인 점만 남깁니다. 홀짝의 무늬가 같은 정수점은 $2\mathbb{Z}^n$만큼 옮겨 놓은 것들이므로, 남은 점들은 $2\mathbb{Z}^n$의 복사본 $2^k$개를 부호어의 자리에 놓은 것입니다.

$\sqrt{2}$로 나누는 까닭은 두 쌍대를 맞추기 위해서입니다. 부호에서 $x \cdot y = [0]$이라는 것은 정수의 내적 $\langle x, y \rangle$가 짝수라는 말이고, $\frac{1}{\sqrt{2}}x$와 $\frac{1}{\sqrt{2}}y$의 내적은 그 절반이라 바로 정수입니다. 그래서 부호의 직교가 격자의 정수성으로 옮겨집니다. 무게가 $4$의 배수라는 것이 노름의 제곱이 짝수라는 것으로 옮겨지는 것도, 홀수의 제곱이 $4$로 나누어 $1$이 남기 때문입니다.

짧은 벡터에는 두 종류가 있습니다. 하나는 부호어에서 온 것으로, 무게가 작을수록 짧습니다. 다른 하나는 어느 부호에서나 생기는 $\sqrt{2}\,e_i$입니다. 부호의 최소 거리를 아무리 키워도 뒤의 것 때문에 노름의 제곱의 최솟값은 $2$를 넘지 못합니다.

## 증명

:::idea
$\rho$는 군 준동형이므로 제1 동형 정리로 지표를 셉니다. 쌍대는 한쪽 포함을 직접 보이고 여부피가 같다는 것으로 끝냅니다.
:::

:::hint
$\rho : \mathbb{Z}^n \to \mathbb{Z}_2^n$에 이어 몫군 $\mathbb{Z}_2^n / C$로 보내면, 그 핵은 무엇입니까?
:::

:::hint
$x$의 좌표 가운데 홀수가 $w$개이면 $\lVert x \rVert^2$을 $4$로 나눈 나머지는 $w$로 정해집니다.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]]의 번호이다. $\Lambda = \{x \in \mathbb{Z}^n : \rho(x) \in C\}$로 두면 $\mathfrak{L}_C = \frac{1}{\sqrt{2}}\Lambda$이다. [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $\rho$는 덧셈군 $\mathbb{Z}^n$에서 $\mathbb{Z}_2^n$으로의 준동형이고, 동치류마다 대표가 있으므로 전사이다. $\rho(x) = 0$인 것은 정확히 $x$의 모든 좌표가 짝수일 때, 곧 $x \in 2\mathbb{Z}^n$일 때이다. 또 $x, y \in \mathbb{Z}^n$이면 같은 (2)에 의해
$$
\rho(x) \cdot \rho(y) = [\langle x, y \rangle] \quad (*)
$$
이다.

**1의 증명.** $\rho$에 [[canonical-homomorphism|표준 준동형]] $\mathbb{Z}_2^n \to \mathbb{Z}_2^n / C$를 이은 준동형은 전사이고 핵이 $\Lambda$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\mathbb{Z}^n / \Lambda$는 $\mathbb{Z}_2^n / C$와 동형이다. $|C| = 2^k$이고 $|\mathbb{Z}_2^n| = 2^n$이므로([[linear-code|선형 부호]]의 (1)의 (iii), (4)) [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[\mathbb{Z}^n : \Lambda] = 2^{n-k}$이다. 격자 (2)의 (i)에 의해 $\Lambda$는 여부피가 $2^{n-k}$인 격자이다. $\frac{1}{\sqrt{2}}$배는 행렬식이 $(\sqrt{2})^{-n}$인 가역인 선형사상이므로, 격자 (4)에 의해 $\mathfrak{L}_C$는 격자이고
$$
\operatorname{covol}(\mathfrak{L}_C) = \frac{2^{n-k}}{(\sqrt{2})^n} = \frac{(\sqrt{2})^n}{2^k}
$$
이다. $2 = \sqrt{2} \cdot \sqrt{2}$를 썼다.

$x \in \mathbb{Z}^n$이면 $\sqrt{2}\,x = \frac{1}{\sqrt{2}}(2x)$이고 $\rho(2x) = 0 \in C$이므로 $\sqrt{2}\,\mathbb{Z}^n \subseteq \mathfrak{L}_C$이다. $\rho$를 $\Lambda$로 제한한 준동형 $\Lambda \to C$는 전사이고 핵이 $2\mathbb{Z}^n$이므로 제1 동형 정리의 (3)에 의해 $\Lambda$에서 $2\mathbb{Z}^n$의 지표는 $|C| = 2^k$이다. $\frac{1}{\sqrt{2}}$배는 군의 동형사상이므로 $\mathfrak{L}_C$에서 $\sqrt{2}\,\mathbb{Z}^n$의 지표도 $2^k$이다.

$C \subseteq D$이면 정의에서 $\mathfrak{L}_C \subseteq \mathfrak{L}_D$이다. 거꾸로 $\mathfrak{L}_C \subseteq \mathfrak{L}_D$이고 $c \in C$이면, $\rho(x) = c$인 $x \in \mathbb{Z}^n$을 잡을 때 $\frac{1}{\sqrt{2}}x \in \mathfrak{L}_D$이므로 $c = \rho(x) \in D$이다. 두 방향의 포함을 합치면 같음에 관한 말을 얻는다.

**2의 증명.** $x, y \in \mathbb{Z}^n$이고 $\rho(x) \in C$, $\rho(y) \in C^\perp$라 하자. $(*)$에 의해 $[\langle x, y \rangle] = [0]$이므로 $\langle x, y \rangle$는 짝수이고
$$
\Bigl\langle \tfrac{1}{\sqrt{2}}x,\ \tfrac{1}{\sqrt{2}}y \Bigr\rangle = \tfrac{1}{2}\langle x, y \rangle
$$
는 정수이다. 따라서 $\mathfrak{L}_{C^\perp} \subseteq (\mathfrak{L}_C)^{*}$이다. $C^\perp$의 차원은 [[dual-code|쌍대 부호]]의 (3)에 의해 $n - k$이므로 (1)과 [[dual-lattice|쌍대 격자]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{covol}(\mathfrak{L}_{C^\perp}) &= \frac{(\sqrt{2})^n}{2^{n-k}} = \frac{2^k}{(\sqrt{2})^n} \\
&= \operatorname{covol}((\mathfrak{L}_C)^{*})
\end{aligned}
$$
이다. 격자 (2)의 (ii)에 의해 두 격자는 같다.

**3의 증명.** [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (2)에 의해 $\mathfrak{L}_C$가 정수 격자인 것은 정확히 $\mathfrak{L}_C \subseteq (\mathfrak{L}_C)^{*} = \mathfrak{L}_{C^\perp}$일 때이고, 유니모듈러 격자인 것은 정확히 $\mathfrak{L}_C = \mathfrak{L}_{C^\perp}$일 때이다. (1)의 끝부분에 의해 이것은 각각 $C \subseteq C^\perp$, $C = C^\perp$와 같은 말이다.

**4의 증명.** $x \in \mathbb{Z}^n$이라 하자. 짝수 $2a$의 제곱은 $4a^2$이고 홀수 $2a + 1$의 제곱은 $4(a^2 + a) + 1$이다. $x$의 홀수인 좌표의 개수는 $\operatorname{wt}(\rho(x))$이므로
$$
\lVert x \rVert^2 \equiv \operatorname{wt}(\rho(x)) \pmod 4
$$
이다. $\lVert \frac{1}{\sqrt{2}}x \rVert^2 = \frac{1}{2}\lVert x \rVert^2$이 짝수인 정수인 것은 정확히 $\lVert x \rVert^2$이 $4$의 배수일 때이고, 이것은 정확히 $\operatorname{wt}(\rho(x))$가 $4$의 배수일 때이다. $x$가 $\Lambda$의 원소를 모두 지나면 $\rho(x)$는 $C$의 원소를 모두 지나므로, $\mathfrak{L}_C$가 짝수 격자인 것은 정확히 $C$가 이중 짝수 부호일 때이다. 둘째 문장은 이것과 (3)이다.

**5의 증명.** (i) $w = \operatorname{wt}(c)$라 하자. $\rho(x) = c$이면 $x$의 좌표는 $c_i = [1]$인 $w$개의 자리에서 홀수이고 나머지 자리에서 짝수이다. 홀수의 제곱은 $1$ 이상이고 $1$인 것은 $1$과 $-1$뿐이며, 짝수의 제곱은 $0$ 이상이고 $0$인 것은 $0$뿐이다. 따라서 $\lVert x \rVert^2 \ge w$이고, 등호는 정확히 홀수 자리의 좌표가 모두 $1$이나 $-1$이고 나머지가 $0$일 때 성립한다. 그런 $x$는 부호를 자리마다 따로 정하므로 $2^w$개이다([[number-of-functions|함수의 개수]]). $\lVert \frac{1}{\sqrt{2}}x \rVert^2 = \frac{1}{2}\lVert x \rVert^2$이다.

(ii) $\rho(x) = 0$이고 $x \ne 0$이면 $0$이 아닌 좌표는 짝수이므로 $\lVert x \rVert^2 \ge 4$이고, $x = 2e_1$에서 등호가 성립한다. 곧 $\rho(x) = 0$인 $x$가 주는 $0$이 아닌 원소의 노름의 제곱의 최솟값은 $2$이다. $C = \{0\}$이면 이것이 전부이다. $C \ne \{0\}$이면 (i)에 의해 $c \ne 0$인 부호어들이 주는 최솟값은 $\operatorname{wt}(c)/2$의 최솟값이고, $0$이 아닌 부호어의 무게의 최솟값은 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $d$이다.

(iii) $\lVert \frac{1}{\sqrt{2}}x \rVert^2 = 2$인 것은 정확히 $\lVert x \rVert^2 = 4$일 때이다. 정수의 제곱 $n$개의 합이 $4$이면, 제곱이 $4$인 좌표가 하나이고 나머지가 $0$이거나, 제곱이 $1$인 좌표가 넷이고 나머지가 $0$이다. $3$ 이상인 정수의 제곱은 $4$보다 크기 때문이다. 앞의 것은 $x = \pm 2e_i$의 $2n$개이고 $\rho(x) = 0 \in C$이다. 뒤의 것은 무게가 $4$인 단어 $c = \rho(x)$마다 (i)의 $2^4 = 16$개이고, $\Lambda$에 드는 것은 $c \in C$인 것이다. 따라서 모두 $2n + 16A_4$개이고, $\frac{1}{\sqrt{2}}(\pm 2e_i) = \pm\sqrt{2}\,e_i$이다.
:::

## 예시와 반례

:::example[길이 $2$의 반복 부호]
$C = \{00, 11\}$이면 $\Lambda$는 두 좌표의 홀짝이 같은 정수점 전체입니다. $\mathfrak{L}_C$는 $\frac{1}{\sqrt{2}}(1, 1)$과 $\frac{1}{\sqrt{2}}(1, -1)$이 정하는 격자이고, 이 둘은 길이가 $1$이고 직교하므로 $\mathbb{Z}^2$을 돌린 것입니다. $C$는 자기 쌍대 부호이고 $\mathfrak{L}_C$는 유니모듈러 격자입니다. 무게가 $2$인 부호어가 있어 짝수 격자는 아닙니다.
:::

:::example[길이 $4$의 짝수 무게 부호]
$C$가 길이 $4$의 무게가 짝수인 단어 전체이면 $k = 3$이고, [[root-lattices-a-and-d|근 격자]] $\mathfrak{L}(\mathrm{D}_4)$로 적으면 $\mathfrak{L}_C = \frac{1}{\sqrt{2}}\mathfrak{L}(\mathrm{D}_4)$입니다. 여부피는 $4/8 = \frac{1}{2}$입니다. 쌍대 부호는 $\{0000, 1111\}$이므로 (2)에 의해 쌍대 격자는 홀짝이 모두 같은 정수점을 $\sqrt{2}$로 나눈 것이고, 그 여부피는 $4/2 = 2$입니다.
:::

:::counterexample[최소 거리가 $4$보다 큰데 노름의 제곱의 최솟값은 $2$인 격자]
$C = \{00000000, 11111111\}$의 최소 거리는 $8$이고 $d/2 = 4$입니다. 그러나 $\sqrt{2}\,e_1 \in \mathfrak{L}_C$의 노름의 제곱은 $2$입니다. 이 격자에서 노름의 제곱이 $2$인 원소는 $\pm\sqrt{2}\,e_i$의 $16$개뿐이고, 부호어에서 온 가장 짧은 벡터의 노름의 제곱은 $4$입니다.
:::

## 확인 질문

:::check[$C = \mathbb{Z}_2^n$이면 $\mathfrak{L}_C$와 그 쌍대 격자는 무엇인가?]
$\rho(x)$에 조건이 없으므로 $\mathfrak{L}_C = \frac{1}{\sqrt{2}}\mathbb{Z}^n$입니다. $C^\perp = \{0\}$이므로 쌍대 격자는 $\sqrt{2}\,\mathbb{Z}^n$입니다. 여부피는 $(\sqrt{2})^n/2^n$과 $(\sqrt{2})^n$이고 곱은 $1$입니다.
:::

:::check[$n$이 홀수이면 $\mathfrak{L}_C$가 유니모듈러 격자일 수 있는가?]
없습니다. (3)에 의해 $C$가 자기 쌍대 부호여야 하는데, 그러면 [[dual-code|쌍대 부호]]의 (6)에 의해 $n = 2k$입니다. $n$이 홀수여도 $\mathbb{Z}^n$ 같은 유니모듈러 격자는 있으므로, 모든 유니모듈러 격자가 이 구성으로 바로 나오는 것은 아닙니다.
:::
