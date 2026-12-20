---
title: 순환 부호의 생성 행렬과 검사 행렬
title_en: Generator and Parity-Check Matrices of a Cyclic Code
aliases: [순환 부호의 생성 행렬, 순환 부호의 검사 행렬, generator matrix of a cyclic code, parity-check matrix of a cyclic code]
kind: theorem
proof: full
field: information-theory
msc: ["94B15"]
level: undergrad
summary: 길이 n, 차원 k 인 순환 부호에서, 생성 다항식 g 의 계수를 한 칸씩 내려 적은 n × k 행렬은 생성 행렬이고 그 열은 g 의 단어와 그것을 자리옮김한 단어들이다. 검사 다항식 h 의 계수를 높은 차수부터 적어 한 칸씩 밀어 늘어놓은 (n − k) × n 행렬은 검사 행렬이고, 단어 x 에 곱한 값의 j 번째 좌표는 h·pol(x) 의 k + j − 1 차 계수이다. 두 행렬의 곱은 영행렬이다.
requires: [set, subset, function, injective-surjective-bijective, ring, field, polynomial-ring, degree-of-a-polynomial, finite-sums-in-a-ring, well-ordering-principle, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, block-code-and-minimum-distance, block-code-examples, linear-code, generator-matrix, parity-check-matrix, linear-code-examples, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one, cyclic-codes-are-ideals, generator-polynomial-of-cyclic-code, dimension-of-cyclic-code, check-polynomial-of-cyclic-code]
sources:
  - ref: judson-abstract-algebra
    loc: "22.2절 Polynomial Codes, Example 22.15, p.283, Example 22.17, p.284, Proposition 22.18 앞 문단, Proposition 22.18, Example 22.19, p.285; 22.4절 Exercise 10, p.289, Exercise 29, p.290–291"
    checked: original
    note: "출처는 Proposition 22.18 앞 문단에서 xⁿ − 1 = g(x)h(x), g = g_0 + ⋯ + g_{n−k}x^{n−k}, h = h_0 + ⋯ + h_kx^k 로 두고, 첫째 열이 g_0, g_1, …, g_{n−k}, 0, …, 0 이고 열마다 한 칸씩 내려간 n × k 행렬 G 와, 행마다 h_k, …, h_0 을 적되 첫째 행은 오른쪽 끝에, 마지막 행은 왼쪽 끝에 둔 (n − k) × n 행렬 H 를 적는다. Proposition 22.18 은 G 와 H 가 각각 생성 행렬과 검사 행렬이고 HG = 0 이라고 진술하고 'We will leave the details of the proof of the following proposition as an exercise' 라 하며, Exercise 29 가 그 (a)–(c)를 증명하라 한다. 이 항목의 G_C 는 출처의 G 와 같은 행렬이고, H_C 는 출처의 H 의 행을 거꾸로 늘어놓은 것이다(H_C 의 첫째 행이 출처의 마지막 행이다). 행의 순서를 바꾸어도 검사 행렬이라는 것은 변하지 않는다. Example 22.17 은 g = 1 + x + x³, n = 7 의 G 를, Example 22.19 는 h = 1 + x + x² + x⁴ 로 만든 H 를 적는다. 예시 '길이 7인 이진 순환 부호의 두 행렬'의 G_C 는 Example 22.17 의 G 와 같고, H_C 는 Example 22.19 의 H 의 행을 거꾸로 늘어놓은 것이다. 예시 '원소가 셋인 체 위의 두 행렬'은 Example 22.15 가 g = 1 + x³ 이 생성하는 (6, 3)-부호(세 비트를 두 번 되풀이하는 단어)의 생성 행렬을 1, x, x² 의 부호화로 구해 Example 22.14 의 G₁ 이라 하고 검사 행렬 H 를 적는 것과 같은 꼴(g = X^m + 1)을 ℤ₃, n = 4 에서 본 것이다. 출처의 단어는 0 부터 번호를 매기고, 이 항목은 1 부터 매겨 x_i 를 X^{i−1} 의 계수로 둔다. 확인 질문 '생성 다항식이 $X + 1$인 길이 $n \\ge 2$인 이진 순환 부호의 $H_C$는?' 의 부호는 Exercise 10 이 짝수 무게 단어 전체라고 보이라 하는 ⟨t + 1⟩ 이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
단어의 다항식 $\operatorname{pol}$은 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 것이고 길이가 $n$이 아닌 단어에도 같은 식으로 쓴다. 순환 부호와 $\operatorname{cyc}$는 [[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]의 것, 생성 다항식은 [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 것, 순환 부호의 차원과 단어 $w_1, \dots, w_k$는 [[dimension-of-cyclic-code|순환 부호의 차원]]의 (3), (4)의 것, 검사 다항식은 [[check-polynomial-of-cyclic-code|순환 부호의 검사 다항식]]의 것이다. 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것이다. $M_{m \times n}(F)$, 성분, 열, 행, 영행렬 $O$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 곱 $Ax$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 계수 $\operatorname{coef}_j$는 [[polynomial-ring|다항식환]]의 것이다.

아래에서 $F$는 유한체, $n$은 자연수, $C$는 $F$ 위의 길이 $n$인 순환 부호이고, $g$와 $h$는 그 생성 다항식과 검사 다항식이며 $k$는 $C$의 차원이다. 따라서 $\deg g = n - k$이고 $\deg h = k$이다.

**생성 다항식에서 만든 생성 행렬.** $k \ge 1$일 때, $i \in \{1, \dots, n\}$, $j \in \{1, \dots, k\}$에서 $(i, j)$ 성분이
$$
\begin{cases} \operatorname{coef}_{i-j}(g) & (i \ge j) \\ 0 & (i < j) \end{cases}
$$
인 행렬을 $G_C \in M_{n \times k}(F)$로 쓴다.

**검사 다항식에서 만든 검사 행렬.** $k < n$일 때, $j \in \{1, \dots, n - k\}$, $i \in \{1, \dots, n\}$에서 $(j, i)$ 성분이
$$
\begin{cases} \operatorname{coef}_{k+j-i}(h) & (j \le i \le j + k) \\ 0 & (\text{그 밖}) \end{cases}
$$
인 행렬을 $H_C \in M_{(n-k) \times n}(F)$로 쓴다. 곧 $H_C$의 $j$번째 행은 $j - 1$개의 $0$ 다음에 $\operatorname{coef}_k(h), \operatorname{coef}_{k-1}(h), \dots, \operatorname{coef}_0(h)$를 적고 나머지를 $0$으로 채운 것이다.

1. (생성 행렬) $k \ge 1$이라 하자.
   - (i) $a \in F^k$이면 $\operatorname{pol}(G_C a) = g\operatorname{pol}(a)$이다.
   - (ii) $G_C$의 $j$번째 열은 $w_j$이다. 곧 첫째 열은 $c_g$이고, $j \le k - 1$이면 $j + 1$번째 열은 $j$번째 열의 $\operatorname{cyc}$이다.
   - (iii) $G_C$는 $C$의 생성 행렬이다.
2. (검사 행렬) $k < n$이라 하자.
   - (i) $x \in F^n$이고 $j \in \{1, \dots, n - k\}$이면 $H_C x$의 $j$번째 좌표는 $\operatorname{coef}_{k+j-1}\bigl(h\operatorname{pol}(x)\bigr)$이다.
   - (ii) $H_C$의 행은 일차독립이다.
   - (iii) $H_C$는 $C$의 검사 행렬이다. 곧 $x \in F^n$에 대하여 $x \in C$인 것은 정확히 $H_C x = 0$일 때이고, 정확히 $k \le t \le n - 1$인 모든 $t$에서 $\operatorname{coef}_t\bigl(h\operatorname{pol}(x)\bigr) = 0$일 때이다.
3. (곱) $1 \le k < n$이면 $H_C G_C = O$이다.
:::

:::english
Let $C$ be a cyclic code of length $n$ and dimension $k$ over a finite field $F$, with generator polynomial $g$ and check polynomial $h$.

For $k \ge 1$, $G_C \in M_{n \times k}(F)$ has $(i, j)$ entry $\operatorname{coef}_{i-j}(g)$ if $i \ge j$ and $0$ otherwise. For $k < n$, $H_C \in M_{(n-k) \times n}(F)$ has $(j, i)$ entry $\operatorname{coef}_{k+j-i}(h)$ if $j \le i \le j + k$ and $0$ otherwise.

1. If $k \ge 1$: $\operatorname{pol}(G_C a) = g\operatorname{pol}(a)$; the $j$-th column of $G_C$ is $w_j$ (the shifts of $c_g$); and $G_C$ is a generator matrix of $C$.
2. If $k < n$: the $j$-th coordinate of $H_C x$ is $\operatorname{coef}_{k+j-1}(h\operatorname{pol}(x))$; the rows of $H_C$ are linearly independent; and $H_C$ is a parity-check matrix of $C$, i.e. $x \in C$ iff $H_C x = 0$ iff $\operatorname{coef}_t(h\operatorname{pol}(x)) = 0$ for $k \le t \le n - 1$.
3. If $1 \le k < n$, then $H_C G_C = O$.
:::

## 직관

$G_C$의 $j$번째 열은 $X^{j-1}g$의 계수를 위에서부터 적은 것이므로, $G_C a$는 계수 $a_1, \dots, a_k$로 $g, Xg, \dots, X^{k-1}g$를 더한 것, 곧 $g\operatorname{pol}(a)$의 단어입니다. [[dimension-of-cyclic-code|순환 부호의 차원]]의 (2)의 부호화가 행렬 하나로 적힌 셈입니다.

$H_C$는 곱셈 $h\operatorname{pol}(x)$의 계수를 읽는 행렬입니다. $h\operatorname{pol}(x)$의 $t$차 계수는 $\operatorname{coef}_s(h)$와 $x_i$($X^{i-1}$의 계수)의 곱을 $s + i - 1 = t$인 쌍에 대하여 더한 것이어서, $x_1, x_2, \dots$에 곱하는 $h$의 계수가 높은 차수부터 내려옵니다. 그래서 행에는 $h$의 계수를 거꾸로 적습니다. 부호어 $x$의 다항식은 $gm$이고 $\deg m \le k - 1$이므로 $h\operatorname{pol}(x) = X^n m - m$에는 $k$차부터 $n - 1$차까지의 계수가 없습니다. $H_C$는 바로 그 $n - k$개의 계수를 봅니다.

$k = 0$이면 $C = \{0\}$이고 생성 행렬은 정하지 않으며, $h = 1$이어서 $H_C$는 단위행렬 $I_n$입니다. $k = n$이면 $C = F^n$이고 검사 행렬은 정하지 않습니다.

## 증명

:::idea
행렬과 벡터의 곱의 좌표를 다항식의 계수로 바꿔 적는다. 생성 행렬은 그 열이 이미 아는 기저 $w_1, \dots, w_k$라는 것으로, 검사 행렬은 부호어가 핵에 든다는 것과 행이 계단 꼴이어서 일차독립이라는 것, 그리고 차원을 세어 보인다.
:::

:::hint[1]
[[polynomial-ring|다항식환]]의 (4)의 (ii)에 의해 $\operatorname{coef}_t(X^{i-1}h)$는 $t \ge i - 1$이면 $\operatorname{coef}_{t-i+1}(h)$이고 $t < i - 1$이면 $0$이다. 여기에 $t = k + j - 1$을 넣는다.
:::

:::hint[2]
$H_C$의 행이 일차독립이라는 것: $j$번째 행은 $j$번째 성분이 $\operatorname{coef}_k(h) = 1$이고 그 왼쪽이 모두 $0$이다. 계수가 $0$이 아닌 행 가운데 번호가 가장 작은 것을 본다.
:::

:::proof
[[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]을 "대응"으로 줄여 부르고, [[dimension-of-cyclic-code|순환 부호의 차원]]은 이름 그대로 부른다. [[check-polynomial-of-cyclic-code|순환 부호의 검사 다항식]]의 (2)의 (i)에 의해 $h$는 모닉이고 $\deg h = k$이다. [[polynomial-ring|다항식환]]의 (4)의 (ii)를 "자리 올리기"라 부른다: $p \ge 0$이면 $\operatorname{coef}_t(X^p f)$는 $t \ge p$일 때 $\operatorname{coef}_{t-p}(f)$이고 $t < p$일 때 $0$이다.

**(1)의 (i).** $a \in F^k$이고 $i \in \{1, \dots, n\}$이라 하자. 행렬의 곱의 정의에 의해 $G_C a$의 $i$번째 좌표는 $\sum_{j=1}^{k} (G_C)_{i,j}\,a_j$이다. 자리 올리기에 의해 $(G_C)_{i,j} = \operatorname{coef}_{i-1}(X^{j-1}g)$이다($i \ge j$이면 $i - 1 \ge j - 1$이고 값이 $\operatorname{coef}_{i-j}(g)$, $i < j$이면 $0$). 다항식환의 (2)와 (3)의 (iii)에 의해
$$
\begin{aligned}
(G_C a)_i &= \sum_{j=1}^{k} a_j \operatorname{coef}_{i-1}(X^{j-1}g) \\
&= \operatorname{coef}_{i-1}\Bigl(\sum_{j=1}^{k} a_j X^{j-1} g\Bigr) \\
&= \operatorname{coef}_{i-1}\bigl(g\operatorname{pol}(a)\bigr)
\end{aligned}
$$
이다. 마지막 등호는 $\operatorname{pol}(a) = \sum_{j} a_j X^{j-1}$과 [[finite-sums-in-a-ring|환의 유한 합]]의 (9)이다. 순환 부호의 차원의 (2)에 의해 $\operatorname{pol}(z) = g\operatorname{pol}(a)$인 $z \in F^n$이 있고, 대응의 (1)의 (i)에 의해 $z_i = \operatorname{coef}_{i-1}(g\operatorname{pol}(a)) = (G_C a)_i$이므로 $G_C a = z$, 곧 $\operatorname{pol}(G_C a) = g\operatorname{pol}(a)$이다.

**(1)의 (ii).** [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $G_C$의 $j$번째 열은 $G_C e_j$이고, (i)과 $\operatorname{pol}(e_j) = X^{j-1}$에 의해 그 다항식은 $X^{j-1}g = \operatorname{pol}(w_j)$이다. $\operatorname{pol}$이 단사이므로(대응의 (1)의 (iv)) 이 열은 $w_j$이다. 나머지는 순환 부호의 차원의 (4)의 (i)이다.

**(1)의 (iii).** (ii)와 순환 부호의 차원의 (4)의 (iii)에 의해 $G_C$의 열 $w_1, \dots, w_k$는 $C$의 기저이므로, [[generator-matrix|생성 행렬]]의 정의에 의해 $G_C$는 $C$의 생성 행렬이다.

**(2)의 (i).** $x \in F^n$이고 $t \ge 0$이라 하자. $\operatorname{pol}(x) = \sum_{i=1}^{n} x_i X^{i-1}$이므로 위와 같이
$$
\begin{aligned}
&\operatorname{coef}_t\bigl(h\operatorname{pol}(x)\bigr) \\
&\quad = \sum_{i=1}^{n} x_i \operatorname{coef}_t(X^{i-1}h)
\end{aligned}
$$
이다. $t = k + j - 1$($1 \le j \le n - k$)이라 하자. 자리 올리기에 의해 $\operatorname{coef}_t(X^{i-1}h)$는 $i \le k + j$일 때 $\operatorname{coef}_{k+j-i}(h)$이고 $i > k + j$일 때 $0$이다. 또 $i < j$이면 $k + j - i > k = \deg h$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $\operatorname{coef}_{k+j-i}(h) = 0$이다. 따라서 $\operatorname{coef}_t(X^{i-1}h)$는 $H_C$의 $(j, i)$ 성분이고, 위 합은 $H_C x$의 $j$번째 좌표이다.

**(2)의 (ii).** $j$번째 행을 $\mathbf{r}_j \in F^n$이라 하자. $\mathbf{r}_j$의 $j$번째 성분은 $\operatorname{coef}_k(h) = 1$이고, $i < j$이면 $i$번째 성분은 $0$이다. $\sum_{j=1}^{n-k} \beta_j \mathbf{r}_j = 0$인데 어떤 $\beta_j$가 $0$이 아니라 하자. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $\beta_j \ne 0$인 $j$ 가운데 가장 작은 것 $j_0$이 있다. 이 합의 $j_0$번째 좌표를 보면, $j < j_0$인 항은 $\beta_j = 0$이고 $j > j_0$인 항은 $\mathbf{r}_j$의 $j_0$번째 성분이 $0$이므로, 그 좌표는 $\beta_{j_0} \cdot 1 = \beta_{j_0} \ne 0$이어서 모순이다. 따라서 모든 $\beta_j$가 $0$이고 행은 일차독립이다.

**(2)의 (iii).** 먼저 $C \subseteq \operatorname{Ker} T_{H_C}$를 보인다. $x \in C$이면 순환 부호의 차원의 (1)에 의해 $\operatorname{pol}(x) = gm$이고 $m = 0$이거나 $\deg m \le k - 1$이다. 그러면 $h\operatorname{pol}(x) = (X^n - 1)m = X^n m - m$이다. $k \le t \le n - 1$이면 자리 올리기에 의해 $\operatorname{coef}_t(X^n m) = 0$($t < n$)이고, 다항식의 차수의 (1)에 의해 $\operatorname{coef}_t(m) = 0$($t \ge k > \deg m$, 또는 $m = 0$)이므로 다항식환의 (2)에 의해 $\operatorname{coef}_t(h\operatorname{pol}(x)) = 0$이다. (i)에 의해 $H_C x = 0$이다.

(ii)와 [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (4)에 의해 $\operatorname{rank} H_C = n - k$이고, [[linear-code|선형 부호]]의 (2)의 (i)에 의해 $\operatorname{Ker} T_{H_C}$는 차원이 $n - (n - k) = k$인 선형 부호이다. $C$는 차원이 $k$인 부분공간이고 $C \subseteq \operatorname{Ker} T_{H_C}$이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $C = \operatorname{Ker} T_{H_C}$이다. $k < n$이고 행이 일차독립이므로 $H_C$는 [[parity-check-matrix|검사 행렬]]의 정의에 의해 $C$의 검사 행렬이다. 마지막 판정은 (i)로 $H_C x = 0$을 계수로 바꿔 적은 것이다.

**(3).** (1)의 (iii)과 (2)의 (iii), 그리고 검사 행렬의 (3)의 (i)이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 7인 이진 순환 부호의 두 행렬]
$F = \mathbb{Z}_2$, $n = 7$, $g = X^3 + X + 1$이 생성하는 순환 부호 $C$에서 $k = 4$이고 검사 다항식은 $h = X^4 + X^2 + X + 1$입니다([[check-polynomial-of-cyclic-code|순환 부호의 검사 다항식]]의 예시). $g$의 계수는 낮은 차수부터 $1, 1, 0, 1$이고 $h$의 계수는 높은 차수부터 $1, 0, 1, 1, 1$이므로
$$
G_C = \begin{pmatrix}
1 & 0 & 0 & 0 \\
1 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 \\
1 & 0 & 1 & 1 \\
0 & 1 & 0 & 1 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{pmatrix}
$$
이고
$$
H_C = \begin{pmatrix}
1 & 0 & 1 & 1 & 1 & 0 & 0 \\
0 & 1 & 0 & 1 & 1 & 1 & 0 \\
0 & 0 & 1 & 0 & 1 & 1 & 1
\end{pmatrix}
$$
입니다. $G_C$의 열은 $1101000$, $0110100$, $0011010$, $0001101$로 차례로 한 칸씩 옮긴 단어이고, $H_C G_C$의 열두 성분을 계산하면 모두 $0$입니다. 예컨대 첫째 행과 첫째 열의 곱은 $1 \cdot 1 + 0 \cdot 1 + 1 \cdot 0 + 1 \cdot 1 = 0$입니다.
:::

:::example[원소가 셋인 체 위의 두 행렬]
$F = \mathbb{Z}_3$, $n = 4$, $g = X^2 + 1$이 생성하는 순환 부호에서 $k = 2$이고 $h = X^2 - 1 = X^2 + 2$입니다($X^4 - 1 = (X^2 + 1)(X^2 - 1)$). $h$의 계수는 높은 차수부터 $1, 0, 2$이므로
$$
\begin{gathered}
G_C = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}, \\
H_C = \begin{pmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & 2 \end{pmatrix}
\end{gathered}
$$
이고, $H_C G_C$의 성분은 $1 + 2 = 3 = 0$과 $0$들이어서 $O$입니다. 이 부호의 부호어는 $abab$ 꼴의 단어 $9$개입니다.
:::

:::counterexample[계수를 뒤집지 않고 늘어놓은 행렬]
첫째 예시에서 $h$의 계수를 낮은 차수부터 $1, 1, 1, 0, 1$로 적어 같은 계단 모양으로 늘어놓은 행렬
$$
H' = \begin{pmatrix}
1 & 1 & 1 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & 1 & 1 & 0 & 1
\end{pmatrix}
$$
은 $C$의 검사 행렬이 아닙니다. 부호어 $c_g = 1101000$에 곱하면 셋째 좌표가 $0 + 0 + 1 \cdot 0 + 1 \cdot 1 + 0 + 0 + 0 = 1$이어서 $H' c_g \ne 0$입니다. 행에 $h$의 계수를 높은 차수부터 적는 것은 (2)의 (i)의 계수 계산에서 나온 것입니다.
:::

## 확인 질문

:::check[$C = \{0\}$이면 $H_C$는 무엇인가?]
$k = 0$이고 검사 다항식은 $h = 1$이므로, $(j, i)$ 성분은 $i = j$일 때 $\operatorname{coef}_0(1) = 1$이고 그 밖에는 $0$입니다. $H_C$는 $n \times n$ 단위행렬이고, 그 핵은 $\{0\} = C$입니다.
:::

:::check[생성 다항식이 $X + 1$인 길이 $n \ge 2$인 이진 순환 부호의 $H_C$는?]
$X^n + 1 = (X + 1)(X^{n-1} + \cdots + X + 1)$이므로 $h = X^{n-1} + \cdots + 1$이고 $k = n - 1$, $n - k = 1$입니다. $H_C$는 $1 \times n$ 행렬이고 그 성분은 $\operatorname{coef}_{n-i}(h) = 1$이어서 모든 성분이 $1$입니다. 이것은 [[linear-code-examples|선형 부호의 예]]의 (1)의 (ii)에서 본 합이 $0$인 부호 $U_n$의 검사 행렬과 같습니다.
:::
