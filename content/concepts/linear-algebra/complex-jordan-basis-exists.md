---
title: 복소 조르당 기저의 존재
title_en: Existence of Complex Jordan Bases
aliases: [복소 조르당 기저, 조르당 기저의 존재(복소수), existence of a Jordan basis over the complex numbers]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 복소수 위의 유한차원 벡터공간 V 위의 모든 선형사상 T 는 조르당 기저를 갖는다. 영벡터만의 공간이면 빈 모임이 조르당 기저이고, 그렇지 않으면 그 기저에서 T 의 행렬은 조르당 행렬이며, 사슬들이 속하는 수는 정확히 T 의 고윳값이다.
requires: [set, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, strong-induction, ring, field, finite-sums-in-a-ring, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, finite-preimages-lemma, complex-matrices-have-eigenvalues, concatenating-bases, jordan-block-over-a-ring, jordan-chain-over-a-field, kernel-of-shift-in-jordan-basis]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 th:JordanForm 과 그 증명, src/jc/jc4.tex:2270–2459"
    checked: original
    note: "Hefferon 의 th:JordanForm(jc4.tex:2270–2286)은 모든 변환 t : ℂⁿ → ℂⁿ 이 Jordan form 으로 나타내어진다고 진술한다. 증명(jc4.tex:2295–2459)은 n 에 대한 귀납이고, 고윳값 λ₁ 을 최소다항식의 근으로 얻으며(2307–2309), W = R(t − λ₁) 의 차원 r 이 n 보다 작다는 것(2313–2319), W 가 t − λ₁ 으로 자기 자신에 보내진다는 것(2321–2325), W 위의 string 기저(2326–2334), 끝 벡터의 원상 x_i 를 붙이기(2365–2373), N(t − λ₁) 안에서 W 와 {0} 에서만 만나는 Y 를 잡아 y_j 를 더하기(2374–2383), 개수와 일차독립(2405–2458)의 차례로 간다. 이 항목의 증명은 같은 차례를 따르되 다음을 다르게 한다. (1) 출처의 귀납 가정은 'every transformation of ℂ¹, …, ℂⁿ⁻¹'(2302–2305)이고 바탕은 n = 1(2301)이다. t = λ₁ i 이면 r = 0, 곧 W = {0} 이어서 이 귀납 가정도 바탕도 W 를 덮지 않고, r ≥ 1 이어도 W 는 ℂʳ 이 아니라 ℂⁿ 의 부분공간이다. 이 항목은 '모든 n 차원 복소 벡터공간'에 대한 강한 귀납으로, 바탕을 n = 0(빈 모임)으로 둔다. (2) 출처는 귀납 가정을 W 위의 t − λ₁ 에 쓰고 그 고윳값 λ 를 t 의 것으로 옮기며 '(t − λ₁) − λ = t − (λ₁ − λ)'(2333)라 적는데, 이 등식의 오른쪽은 t − (λ₁ + λ) 여야 한다. 이 항목은 귀납 가정을 T 를 W 로 제한한 사상에 바로 쓴다(W 는 T-불변이다). (3) 출처는 'the number of strings associated with t − λ₁ … is equal to the dimension of W ∩ N(t − λ₁)'(2361–2363)을 맨 오른쪽 벡터들이 핵에 든다는 것만으로 적는다. 이 항목은 이것을 kernel-of-shift-in-jordan-basis 의 (3)으로 인용한다. (4) 출처는 Y 의 차원을 'r − q'(2377)라 하고 'pick r − q linearly independent vectors'(2380)라 적는다. dim N(t − λ₁) = n − r 이므로 그 개수는 (n − r) − q 여야 하고, 그래야 2405–2407 의 '벡터의 개수가 차원과 같다'는 셈이 맞는다(r − q 이면 개수는 r + q + (r − q) = 2r 이다). 이 항목은 핵의 기저를 늘려 m = dim Ker S − q 개를 얻는다. (5) 출처의 식 (∗∗)(2425–2431)는 λ̂ = λ₁ − λ_k 로 (t − λ₁)(w_{i,j}) = w_{i,j−1} + λ̂ w_{i,j} 라 적는데, t − λ₁ = (t − λ_k) + (λ_k − λ₁) 이므로 계수는 λ_k − λ₁ = −λ̂ 이다. 출처의 논증은 λ̂ = 0 인 string 만 쓰므로 결론은 바뀌지 않는다. 이 항목은 이 계산 대신 좌표 공식(kernel-of-shift-in-jordan-basis 의 (1))으로 끝 자리의 좌표가 0 이라는 것을 쓴다. (6) 출처는 원상 x_i 를 string 마다 하나씩 잡는다. 이 항목은 finite-preimages-lemma 의 (2)로 함수 x : K → V 를 한꺼번에 얻는다. 반례 '고윳값이 없는 실선형사상의 예'의 R 의 행렬 (0 −1; 1 0) 은 IV.2 연습문제(jc4.tex:4319–4379)가 복소수 위에서 Jordan form 과 Jordan basis 를 구하게 하는 행렬과 같다."
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 5절 Jordan decomposition theorem, Theorem 5.1 과 그 증명, pp.272–273; 9장 4.2 의 Theorem 4.2 와 그 증명, pp.268–269"
    checked: original
    note: "출처 Theorem 5.1(p.272)은 모든 연산자에 행렬이 (5.1) 꼴의 블록 대각 꼴인 기저(Jordan canonical basis)가 있다고 진술하고, 증명(pp.272–273)은 일반화된 고유공간으로 나눈 뒤(3절 Theorem 3.4 와 Remark 3.5) 각 공간 위의 멱영 연산자에 Corollary 4.3 을 쓴다. 이 항목은 일반화된 고유공간을 쓰지 않고 Hefferon 의 길을 따른다. 출처 Theorem 4.2 의 증명(pp.268–269)은 멱영 연산자에 대하여 같은 꼴의 귀납(Ran A 위의 사슬을 늘리고, 첫 벡터들을 Ker A 의 기저로 늘리고, 개수를 세기)을 한다. 선형대수 4 의 jordan-basis-of-nilpotent-map 이 그 길을 실수 위의 멱영사상에 대해 dim V = 0 을 바탕으로 한 강한 귀납으로 쓴 것이고, 이 항목의 증명은 그것을 멱영이 아닌 T 와 고윳값 λ₁ 의 사슬로 넓힌 것과 같은 구조이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(존재 증명과 실고윳값 판정 증명의 통독, 예의 계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 체 $\mathbb{C}$([[complex-field]]의 (1)) 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $T \in L(V, V)$([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]])라 하자. 조르당 사슬의 모임, 이어 붙인 열, 조르당 기저는 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 것이고, 조르당 블록과 조르당 행렬은 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 것이며, $\mu$에 속하는 사슬과 그 개수는 [[kernel-of-shift-in-jordan-basis|조르당 기저와 고유공간]]의 것이다. 고윳값과 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $[T]_c$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다.

1. (존재) $T$의 조르당 기저가 있다. $V = \{0_V\}$이면 빈 모임이 $T$의 조르당 기저이고, $\dim_{\mathbb{C}} V \ge 1$이면 $T$의 모든 조르당 기저의 사슬의 개수는 $1$ 이상이다.
2. (나오는 수) $(\lambda, p, b)$가 사슬 $r$개로 된 $T$의 조르당 기저이면, 모든 $\lambda_k$는 $T$의 고윳값이고, $T$의 모든 고윳값 $\mu$는 어떤 $\lambda_k$와 같다. $\mu \in \mathbb{C}$에 대한 고유공간의 차원은 이 조르당 기저의 $\mu$에 속하는 사슬의 개수이다.
3. (행렬) $\dim_{\mathbb{C}} V = n \ge 1$이면, $V$의 기저 $c$와 자연수 $r$, $T$의 고윳값의 열 $\lambda_1, \dots, \lambda_r$, $p_1 + \cdots + p_r = n$인 자연수의 열 $p_1, \dots, p_r$이 있어 $[T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이다.
:::

:::english
Let $V$ be a finite-dimensional vector space over the field $\mathbb{C}$ and $T \in L(V, V)$. Collections of Jordan chains, concatenated sequences and Jordan bases are those of the entry on Jordan chains and Jordan bases over a field; Jordan blocks and Jordan matrices are those of the entry on Jordan blocks and Jordan matrices over a ring; chains belonging to $\mu$ and their number are those of the entry on eigenspaces in a Jordan basis. Eigenvalues and eigenspaces are those of the entry on eigenvalues and diagonalization over a field, and $[T]_c$ that of the entry on matrices in bases and similarity over a field.

1. (Existence) $T$ has a Jordan basis. If $V = \{0_V\}$ the empty collection is a Jordan basis of $T$, and if $\dim_{\mathbb{C}} V \ge 1$ then every Jordan basis of $T$ has at least one chain.
2. (The numbers that occur) If $(\lambda, p, b)$ is a Jordan basis of $T$ with $r$ chains, then every $\lambda_k$ is an eigenvalue of $T$, and every eigenvalue $\mu$ of $T$ equals some $\lambda_k$. For $\mu \in \mathbb{C}$, the dimension of the eigenspace for $\mu$ is the number of chains of this Jordan basis belonging to $\mu$.
3. (Matrices) If $\dim_{\mathbb{C}} V = n \ge 1$, then there are a basis $c$ of $V$, a natural number $r$, a sequence $\lambda_1, \dots, \lambda_r$ of eigenvalues of $T$ and a sequence of natural numbers $p_1, \dots, p_r$ with $p_1 + \cdots + p_r = n$ such that $[T]_c$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order.
:::

## 직관

증명은 차원을 하나씩 줄여 가는 귀납입니다. $T$의 고윳값 $\lambda_1$을 하나 잡고 $S = T - \lambda_1 i_V$라 하면, $S$는 고유벡터를 $0_V$로 보내므로 상 $W = \operatorname{Ran} S$는 $V$보다 차원이 작고, $T$는 $W$를 밖으로 내보내지 않습니다. 그래서 귀납 가정으로 $W$ 위에서 $T$의 조르당 기저를 얻습니다.

그 기저를 $V$의 조르당 기저로 늘리는 데 두 가지를 더합니다. $\lambda_1$에 속하는 사슬은 끝 벡터가 $W = \operatorname{Ran} S$에 들므로 $S$로 그것에 가는 벡터를 끝에 붙여 한 칸 늘립니다. 그리고 $S$의 핵 가운데 $W$에 들지 않는 몫을 길이 $1$인 사슬로 채웁니다. 늘린 개수는 $\lambda_1$에 속하는 사슬의 개수이고, 채운 개수는 핵의 차원에서 그 개수를 뺀 것이어서, 모두 더하면 $\dim W + \dim \operatorname{Ker} S = \dim V$가 됩니다.

실수 위에서는 첫 단계가 막힐 수 있습니다. 고윳값이 없는 실선형사상이 있기 때문입니다. 복소수 위에서는 영벡터만의 공간이 아닌 한 고윳값이 늘 있으므로, 귀납의 어느 단계에서도 이 첫 단계가 됩니다.

## 증명

:::idea
$\dim V$에 대한 강한 귀납법을 쓴다. 고윳값 $\lambda_1$의 $S = T - \lambda_1 i_V$의 상 $W$에서 조르당 기저를 얻고, $\lambda_1$에 속하는 사슬을 원상으로 한 칸씩 늘리고, 핵의 나머지를 길이 $1$인 사슬로 더한다. 일차독립은 $S$를 적용해 끝 자리의 좌표를 보고, 기저인 것은 개수로 보인다.
:::

:::hint
$W$가 $T$-불변이라는 것과, $T$를 $W$로 제한한 사상의 $\lambda_1$에 속하는 사슬의 첫 벡터들이 $W \cap \operatorname{Ker} S$의 기저라는 것을 먼저 확인한다.
:::

:::hint
새 열의 일차결합이 $0_V$이면 그것을 ($W$의 원소) $+$ (덧붙인 원상들의 일차결합) $+$ (핵에서 더한 벡터들의 일차결합)으로 나누고 $S$를 적용한다. $W$의 원소에 $S$를 적용한 것은 $\lambda_1$에 속하는 사슬의 끝 자리에서 좌표가 $0$이다.
:::

:::proof
**(2)와 (3)이 (1)에서 나오는 것.** (2)는 [[kernel-of-shift-in-jordan-basis|조르당 기저와 고유공간]]의 (4)와 (3)이다. (3)에서 $\dim_{\mathbb{C}} V = n \ge 1$이면 (1)의 조르당 기저 $(\lambda, p, b)$는 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (5)의 (iii)에 의해 사슬이 $r \ge 1$개이고, 같은 항목의 (5)의 (i)에 의해 $s_r = n$이며 이어 붙인 열 $c$에 대하여 $[T]_c$가 진술의 조르당 행렬이다. (2)에 의해 $\lambda_k$는 고윳값이다. (1)의 둘째 문장도 같은 (5)의 (iii)이다.

**(1).** $0$ 이상인 정수 $n$마다 명제 $P(n)$을 "$\mathbb{C}$ 위에서 $n$차원인 모든 벡터공간 $V$와 모든 $T \in L(V, V)$에 대하여 $T$의 조르당 기저가 있다"로 두고, [[strong-induction|강한 귀납법]](시작점 $0$)으로 모든 $n$에서 $P(n)$을 보인다. 차원이 정해지는 것은 [[dimension-over-a-field|체 위의 차원]]의 (4)이다.

*기초 단계.* $n = 0$이면 체 위의 차원의 (6)에 의해 $V = \{0_V\}$이고, 체 위의 조르당 사슬과 조르당 기저의 (5)의 (iii)에 의해 빈 모임이 $T$의 조르당 기저이다.

*귀납 단계.* $n \ge 1$이고 $0 \le m < n$인 모든 $m$에서 $P(m)$이 참이라 하자. $\dim_{\mathbb{C}} V = n$이고 $T \in L(V, V)$라 하자.

(가) [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 $T$의 고윳값 $\lambda_1$이 있다. $S = T - \lambda_1 i_V$라 하면 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 정의에 의해 $S \in L(V, V)$이고, 그 (1)의 (ii)에 의해 $\operatorname{Ker} S \ne \{0_V\}$이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (1), (2)의 (i)에 의해 $W = \operatorname{Ran} S$와 $\operatorname{Ker} S$는 유한차원이고 $d = \dim_{\mathbb{C}} \operatorname{Ker} S$, $w = \dim_{\mathbb{C}} W$에 대하여 $d + w = n$이다. 체 위의 차원의 (6)에 의해 $\operatorname{Ker} S \ne \{0_V\}$이므로 $d \ne 0$, 곧 $d \ge 1$이고 $w = n - d < n$이다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (1)의 (iii)에 의해 $W$는 $T$-불변이고, 그 (3)의 (i)에 의해 $T_W = T|_W \in L(W, W)$이다.

(나) 귀납 가정 $P(w)$에 의해 $T_W$의 조르당 기저 $(\lambda, p, b)$가 있다. 그 사슬의 개수를 $r \ge 0$, 이어 붙인 열을 $c$라 하면 $c$는 $W$의 기저이고 그 길이는 $s_r = w$이다(체 위의 차원의 (4)). 체 위의 조르당 사슬과 조르당 기저의 (6)에 의해 $(\lambda, p, b)$는 $T$의 조르당 사슬의 모임이기도 하고 이어 붙인 열은 같은 $c$이다. $K = \{k \in \{1, \dots, r\} : \lambda_k = \lambda_1\}$로 두고 $q = |K|$, $\sigma : \{1, \dots, q\} \to \{1, \dots, r\}$를 치역이 $K$인 순증가 함수라 하자([[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (1)의 (iv)). 조르당 기저와 고유공간의 (3)을 $T_W$와 $\mu = \lambda_1$에 쓰면, $t$번째 항이 $u_t = b_{\sigma(t),1}$인 열 $u$는 $\operatorname{Ker}(T_W - \lambda_1 i_W)$의 기저이다. 불변 부분공간과 제한의 (3)의 (iv)에 의해 이 핵은 $W \cap \operatorname{Ker} S$이다.

(다) [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (5)에 의해 $u$는 부분공간 $\operatorname{Ker} S$(벡터공간으로 본 것)에서도 일차독립이다. [[basis-extension-over-a-field|체 위의 기저로 늘리기]]의 (2)를 $\operatorname{Ker} S$에 쓰면 $q \le d$이고, 처음 $q$개가 $u$인 길이 $d$인 $\operatorname{Ker} S$의 기저가 있다. $m = d - q$로 두고 그 $(q + j)$번째 항을 $y_j$($1 \le j \le m$)라 하자. 이 기저를 $u, y$로 쓴다. 생성과 일차독립의 (3)의 (i)에 의해 $y_j \ne 0_V$이고, $y_j \in \operatorname{Ker} S$이므로 $Sy_j = 0_V$이다.

(라) $k \in K$이면 $b_{k,p_k}$는 $c$의 항이므로 $W = \operatorname{Ran} S$에 들고, $Sx = b_{k,p_k}$인 $x \in V$가 있다. $K$는 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 모든 $k \in K$에서 $Sx_k = b_{k,p_k}$인 함수 $x : K \to V$가 있다. $k \in K$이면 $\lambda_k = \lambda_1$이므로 $(T - \lambda_k i_V)x_k = b_{k,p_k}$이다.

(마) 새 모임을 만든다. $r \ge 1$이면 체 위의 조르당 사슬과 조르당 기저의 (4)의 (i)에 의해 $(\lambda, p', b')$($k \in K$에서 $p'_k = p_k + 1$, $b'_{k,p_k+1} = x_k$)는 $T$의 조르당 사슬 $r$개의 모임이고, 그 이어 붙인 열 $c'$의 길이는 $s'_r = s_r + q = w + q$이다. $r = 0$이면 $K = \emptyset$, $q = 0$이고 $c'$을 빈 열(빈 모임)로 둔다. $m \ge 1$이면 모든 항이 $\lambda_1$인 길이 $m$인 열 $\lambda^{\circ}$, 모든 항이 $1$인 열 $p^{\circ}$, $b^{\circ}_{j,1} = y_j$로 정한 $(\lambda^{\circ}, p^{\circ}, b^{\circ})$는 같은 항목의 (2)의 (ii)에 의해(길이 $1$인 열 $y_j$는 $y_j \ne 0_V$이고 $(T - \lambda_1 i_V)y_j = 0_V$이다) $T$의 조르당 사슬 $m$개의 모임이다. 그 자리는 [[concatenating-bases|이어 붙인 기저]]의 (2)의 (i)과 귀납으로 $s^{\circ}_j = j$이므로, 그 이어 붙인 열은 $y_1, \dots, y_m$이다. $m = 0$이면 빈 모임으로 둔다. 같은 항목의 (4)의 (ii)에 의해 두 모임을 합친 모임 $\mathcal{M}$은 $T$의 조르당 사슬의 모임이고, 그 이어 붙인 열 $e$는 $c'$과 $y$를 이어 붙인 열이며, 길이는 $\ell + m$이다. 여기서 $\ell = w + q$이고
$$
\begin{aligned}
\ell + m &= w + q + (d - q) \\
&= w + d = n
\end{aligned}
$$
이다.

(바) $e$가 일차독립임을 보인다. 길이 $n$인 스칼라의 열 $\beta$에 대하여 $\sum_{i=1}^{n} \beta_i e_i = 0_V$라 하자. [[finite-sums-in-a-ring|환의 유한 합]]의 (4)와 (5)에 의해 이 합은 $\sum_{i=1}^{\ell} \beta_i c'_i + \sum_{j=1}^{m} \beta_{\ell+j} y_j$이다. $r = 0$이면 첫 합은 빈 합 $0_V$이고, 아래의 $v$와 $z$를 $0_V$로 둔다. $r \ge 1$이라 하자. 체 위의 조르당 사슬과 조르당 기저의 (3)의 (ii)를 $(\lambda, p', b')$에 쓰면 첫 합은 $\sum_{k=1}^{r} \eta_k$이고 $\eta_k = \sum_{j=1}^{p'_k} \beta_{s'_{k-1}+j}\, b'_{k,j}$이다. $k \in K$이면 환의 유한 합의 (2)에 의해 $\eta_k = v_k + \gamma_k x_k$이다. 여기서 $v_k = \sum_{j=1}^{p_k} \beta_{s'_{k-1}+j}\, b_{k,j}$이고 $\gamma_k = \beta_{s'_{k-1}+p_k+1} = \beta_{s'_k}$이다. $k \notin K$이면 $\eta_k = v_k$(같은 식)이다. $k \in K$에서 $z_k = \gamma_k x_k$, $k \notin K$에서 $z_k = 0_V$로 두면 환의 유한 합의 (6)의 (i)에 의해 $\sum_k \eta_k = \sum_k v_k + \sum_k z_k$이고, 환 위의 조르당 블록과 조르당 행렬의 (1)의 (iv)에 의해 $\sum_k z_k = \sum_{t=1}^{q} \gamma_{\sigma(t)}\, x_{\sigma(t)}$이다. $v = \sum_k v_k$로 두면 각 $b_{k,j}$는 부분공간 $W$에 들므로 $v \in W$이다(생성과 일차독립의 (1)의 (ii)). 정리하면
$$
0_V = v + \sum_{t=1}^{q} \gamma_{\sigma(t)}\, x_{\sigma(t)} + \sum_{j=1}^{m} \beta_{\ell+j}\, y_j
$$
이다. 이것을 (★)라 부른다.

양변에 $S$를 적용하면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)과 $Sy_j = 0_V$, $Sx_k = b_{k,p_k}$에 의해
$$
0_V = Sv + \sum_{t=1}^{q} \gamma_{\sigma(t)}\, b_{\sigma(t),p_{\sigma(t)}}
$$
이다. $q \ge 1$이라 하자. 그러면 $r \ge 1$이다. $v \in W$이므로 불변 부분공간과 제한의 (3)의 (ii)에 의해 $Sv = (T_W - \lambda_1 i_W)v$이고, 조르당 기저와 고유공간의 (1)을 $T_W$와 $\mu = \lambda_1$에 쓰면 $k \in K$에서 $Sv$의 $c$에 관한 $s_k$번째 좌표는 $0$이다. 체 위의 조르당 사슬과 조르당 기저의 (3)의 (iv)를 $T_W$의 조르당 기저 $(\lambda, p, b)$(모든 $h_k = p_k$, $a_k = \gamma_k$)에 쓰면 둘째 항의 $c$에 관한 좌표는 $s_k$($k \in K$)에서 $\gamma_k$이다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (3)에 의해 합의 좌표는 좌표의 합이고, $0_V$의 좌표는 모두 $0$이므로 $0 + \gamma_k = 0$, 곧 모든 $k \in K$에서 $\gamma_k = 0$이다. $q = 0$이면 $K = \emptyset$이어서 이 단계에서 보일 것이 없다.

따라서 (★)의 가운데 합은 $0_V$이고([[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)) $v = -\sum_{j} \beta_{\ell+j} y_j$이다. 오른쪽은 $\operatorname{Ker} S$에 들므로 $v \in W \cap \operatorname{Ker} S$이고, (나)에 의해 $v = \sum_{t=1}^{q} \rho_t u_t$인 스칼라의 열 $\rho$가 있다. 그러면 $\sum_t \rho_t u_t + \sum_j \beta_{\ell+j} y_j = 0_V$이고, 환의 유한 합의 (4)와 (5)에 의해 이것은 기저 $u, y$의 계수가 $\rho_1, \dots, \rho_q, \beta_{\ell+1}, \dots, \beta_{\ell+m}$인 일차결합이므로 이 계수가 모두 $0$이다. 특히 모든 $j$에서 $\beta_{\ell+j} = 0$이고 $v = 0_V$이다.

끝으로 $r \ge 1$이면, $(k, j) \in \Lambda$에서 $\alpha_{s_{k-1}+j} = \beta_{s'_{k-1}+j}$로 정한 길이 $w$인 스칼라의 열 $\alpha$를 잡는다(체 위의 조르당 사슬과 조르당 기저의 (3)의 (i)에 의해 각 자리의 값이 하나로 정해진다). 같은 항목의 (3)의 (ii)에 의해 $\sum_{i=1}^{w} \alpha_i c_i = \sum_k v_k = v = 0_V$이고, $c$는 일차독립이므로 모든 $\alpha_i$가 $0$이다. 곧 $j \le p_k$이면 $\beta_{s'_{k-1}+j} = 0$이다. $c'$의 모든 자리는 $(k, j) \in \Lambda'$으로 $s'_{k-1} + j$이고, $j \le p_k$이거나 $k \in K$이고 $j = p_k + 1$이므로, 이미 본 것과 $\gamma_k = 0$에 의해 $1 \le i \le \ell$에서 $\beta_i = 0$이다. 따라서 $\beta$의 모든 항이 $0$이고 $e$는 일차독립이다.

(사) $e$는 길이 $n$인 일차독립인 열이므로 체 위의 기저로 늘리기의 (3)에 의해 $V$의 기저이다. 따라서 $\mathcal{M}$은 $T$의 조르당 기저이고 $P(n)$이 참이다. $\blacksquare$
:::

## 예시와 반례

:::example[증명의 순서로 만든 3 × 3 복소 행렬의 조르당 기저]
복소수 자리에 쓴 실수는 [[complex-field]]의 (3)의 약속대로 읽습니다.
$$
A = \begin{pmatrix} 1 & 0 & 0 \\ i & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \qquad T = T_A
$$
라 합시다. 고윳값 $\lambda_1 = 1$을 잡으면 $S = T_{A - I_3}$이고 $S(x_1, x_2, x_3) = (0,\ ix_1,\ x_3)$입니다. $W = \operatorname{Ran} S = \operatorname{span}(e_2, e_3)$이고 $\operatorname{Ker} S = \operatorname{span}(e_2)$입니다. $T$를 $W$로 제한하면 $Te_2 = e_2$, $Te_3 = 2e_3$이므로 길이 $1$인 사슬 $e_2$($1$에 속함)와 $e_3$($2$에 속함)이 $W$의 조르당 기저입니다. $1$에 속하는 사슬은 $e_2$ 하나이고($q = 1$), $W \cap \operatorname{Ker} S = \operatorname{span}(e_2)$의 기저가 첫 벡터 $e_2$입니다. $Sx = e_2$인 $x$로 $(-i, 0, 0)$을 잡으면 사슬 $e_2, (-i, 0, 0)$이 되고, $d = 1 = q$이므로 더할 $y$는 없습니다. 새 이어 붙인 열 $e_2, (-i, 0, 0), e_3$에서 $T$의 행렬은 블록이 $J_2(1)$, $J_1(2)$인 조르당 행렬입니다. 실제로 $T(-i, 0, 0) = (-i, 1, 0) = e_2 + 1 \cdot (-i, 0, 0)$입니다.
:::

:::counterexample[고윳값이 없는 실선형사상의 예]
$\mathbb{R}^2$ 위에서 $(x_1, x_2)$를 $(-x_2, x_1)$로 보내는 실선형사상 $R$은 고윳값이 없습니다. $Rx = \lambda x$이면 $-x_2 = \lambda x_1$, $x_1 = \lambda x_2$이므로 $x_1 = -\lambda^2 x_1$, $x_2 = -\lambda^2 x_2$이고, $1 + \lambda^2 > 0$이므로 $x = 0$입니다. 그러면 [[kernel-of-shift-in-jordan-basis|조르당 기저와 고유공간]]의 (4)에 의해 $R$의 조르당 기저에는 사슬이 하나도 없어야 하는데, $\dim \mathbb{R}^2 = 2 \ge 1$이므로 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (5)의 (iii)에 의해 그런 조르당 기저는 없습니다. 증명의 (가), 곧 고윳값이 있다는 단계가 실수 위에서는 깨집니다.
:::

## 확인 질문

:::check[T = 5 i_V 이면 증명의 W, q, m 은 무엇인가?]
$\lambda_1 = 5$이면 $S = T - 5\, i_V$는 모든 벡터를 $0_V$로 보내므로 $W = \{0_V\}$이고, 귀납 가정이 주는 $W$의 조르당 기저는 빈 모임입니다. 그래서 $r = 0$, $q = 0$이고, $\operatorname{Ker} S = V$이므로 $m = d = \dim V$입니다. 만든 조르당 기저는 $V$의 기저의 각 항을 $5$에 속하는 길이 $1$인 사슬로 둔 것입니다.
:::

:::check[증명에서 늘린 사슬의 개수와 더한 길이 1 인 사슬의 개수를 더하면 무엇인가?]
늘린 사슬은 $q$개, 더한 사슬은 $m = d - q$개이므로 합은 $d = \dim_{\mathbb{C}} \operatorname{Ker}(T - \lambda_1 i_V)$입니다. 곧 새 조르당 기저에서 $\lambda_1$에 속하는 사슬 가운데 $W$에서 온 것은 모두 늘린 것이고, $\lambda_1$에 속하는 사슬의 개수는 $\lambda_1$에 대한 고유공간의 차원입니다([[kernel-of-shift-in-jordan-basis|조르당 기저와 고유공간]]의 (3)).
:::
