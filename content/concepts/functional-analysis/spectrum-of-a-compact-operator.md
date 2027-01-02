---
title: 콤팩트 작용소의 스펙트럼
title_en: The Spectrum of a Compact Operator
aliases: [콤팩트 작용소의 고윳값, 고윳값의 늘어놓기, 리스–샤우더 정리, spectrum of a compact operator, Riesz–Schauder theorem]
kind: theorem
field: functional-analysis
msc: ["47A10", "47B07", "47A75"]
level: grad
summary: 콤팩트 작용소의 고윳값 가운데 절댓값이 주어진 양수 이상인 것은 유한 개이고, 그 개수는 단위 공의 상을 덮는 작은 공의 개수를 넘지 않는다. 정렬 가분인 바나흐 공간에서는 0 이 아닌 스펙트럼이 모두 고윳값이고, 정해진 규칙으로 늘어놓은 유한열이거나 0 으로 가는 수열이다. 일반화된 고유공간의 차원과 쌍대작용소의 스펙트럼도 다룬다.
requires: [normed-space, banach-space, well-orderably-separable-space, compact-operator, spectrum-of-an-operator, eigenvalue-over-a-field, adjoint-between-banach-spaces, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, compact-unit-ball-and-finite-dimension, riesz-theory-of-compact-operators, fredholm-alternative-in-a-banach-space]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "Theorem 4.5 와 증명 (p.99), Proposition 4.1 (p.95); 4.4.3절의 식 (4.4.7)과 Theorem 4.11 (p.110), Exercise 4.5 (p.110)"
    checked: original
    note: "0 이 아닌 스펙트럼이 0 에만 쌓일 수 있고 고유공간이 유한차원이라는 것을 가분 힐베르트 공간에서, 무한차원이면 0 이 스펙트럼에 든다는 것을 바나흐 공간에서 적는다. 출처의 Theorem 4.5 는 매개변수의 정칙함수인 행렬식의 영점에서 나온다. 이 항목은 고유벡터가 생성하는 부분공간의 사슬을 쓰므로 실수 스칼라에서도 같은 증명이 된다. 식 (4.4.7)의 작용소는 '고윳값이 없는 콤팩트 작용소'의 작용소와 같고, Theorem 4.11 의 (ii)가 그 고윳값과 스펙트럼이다. 증명은 Exercise 4.5 에 맡긴다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "hasEigenvalue_iff_mem_spectrum (Analysis/Normed/Operator/Compact/FredholmAlternative.lean:223)"
    checked: original
    note: "(2)의 첫 문장에 해당하는 형식 진술이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 스펙트럼 $\operatorname{Sp}$는 [[spectrum-of-an-operator|작용소의 스펙트럼]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 쌍대작용소 $K'$은 [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]]의 것이다. 핵은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$X$가 $\mathbb{K}$ 위의 노름공간이고 $K : X \to X$가 콤팩트 작용소라 하자. 다음이 성립한다.

1. (큰 고윳값은 유한 개) $\varepsilon > 0$이 실수이고 $\{Kx : \lVert x \rVert_X \le 1\}$이 반지름이 $\varepsilon/2$인 $m$개의 열린 공으로 덮이면, $|\lambda| \ge \varepsilon$인 $K$의 고윳값 $\lambda$는 $m$개 이하이다. 그런 $m$은 언제나 있다. $X$에 대한 가정은 없다.
2. ($0$이 아닌 스펙트럼) $X$가 정렬 가분인 바나흐 공간이라 하고 $\Lambda = \operatorname{Sp}(K) - \{0\}$이라 하자.
   - (i) $\Lambda$의 원소는 모두 $K$의 고윳값이다.
   - (ii) $\Lambda$는 유한집합이거나, 서로 다른 항의 수열 $(\lambda_n)$으로 남김없이 늘어놓을 수 있고 그때 $(\lambda_n)$은 $0$으로 수렴한다.
   - (iii) $|\lambda| > |\mu|$이거나, $|\lambda| = |\mu|$이고 $\operatorname{Re} \lambda > \operatorname{Re} \mu$이거나, 두 수가 차례로 같고 $\operatorname{Im} \lambda > \operatorname{Im} \mu$일 때 $\lambda$가 $\mu$보다 앞에 놓이는 늘어놓기가 정확히 하나 있다.
3. ($0$) $X$가 무한차원이면 $0 \in \operatorname{Sp}(K)$이다. 따라서 이에 더해 $X$가 정렬 가분인 바나흐 공간이면 $\operatorname{Sp}(K)$는 $\{0\}$과 $K$의 고윳값 전체의 집합의 합집합이다. $X$가 유한차원이면 $\operatorname{Sp}(K)$는 $K$의 고윳값 전체의 집합이고, $0$은 $K$가 단사가 아닐 때에만 여기에 든다.
4. (일반화된 고유공간) $\lambda \in \mathbb{K}$이고 $\lambda \ne 0$이면
   $$
   G = \bigcup_{k=1}^{\infty} \operatorname{Ker}(\lambda i_X - K)^k
   $$
   는 $X$의 유한차원 부분공간이고, $G = \operatorname{Ker}(\lambda i_X - K)^k$인 자연수 $k$가 있다. $X$에 대한 가정은 없다. $G \ne \{0_X\}$인 것은 정확히 $\lambda$가 $K$의 고윳값일 때이다. $X$가 유한차원이고 $d = \dim_{\mathbb{K}} X$이면 $G = \operatorname{Ker}(\lambda i_X - K)^d$이다.
5. (쌍대작용소) $X$가 정렬 가분인 바나흐 공간이면 $\operatorname{Sp}(K') = \operatorname{Sp}(K)$이고, $0$이 아닌 모든 $\lambda \in \mathbb{K}$와 모든 자연수 $k$에서
   $$
   \begin{aligned}
   &\dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_{X'} - K')^k \\
   &\quad = \dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_X - K)^k
   \end{aligned}
   $$
   이다.
6. (가분인 경우) $X$가 가분 바나흐 공간이면 (2), (3)의 둘째 문장, (5)가 다른 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, compact operators, the spectrum $\operatorname{Sp}$, eigenvalues and eigenvectors, the adjoint $K'$, kernels, the identity $i_X$, and dimension are as in the corresponding entries.

Let $X$ be a normed space over $\mathbb{K}$ and $K : X \to X$ a compact operator. The following hold.

1. (Finitely many large eigenvalues) If $\varepsilon > 0$ is real and $\{Kx : \lVert x \rVert_X \le 1\}$ is covered by $m$ open balls of radius $\varepsilon/2$, then $K$ has at most $m$ eigenvalues $\lambda$ with $|\lambda| \ge \varepsilon$. Such an $m$ always exists. Nothing is assumed about $X$.
2. (The nonzero spectrum) Let $X$ be a well-orderably separable Banach space and $\Lambda = \operatorname{Sp}(K) - \{0\}$.
   - (i) Every element of $\Lambda$ is an eigenvalue of $K$.
   - (ii) $\Lambda$ is finite, or it can be listed completely as a sequence $(\lambda_n)$ of distinct terms, and then $(\lambda_n)$ converges to $0$.
   - (iii) There is exactly one listing in which $\lambda$ comes before $\mu$ whenever $|\lambda| > |\mu|$, or $|\lambda| = |\mu|$ and $\operatorname{Re} \lambda > \operatorname{Re} \mu$, or both of these are equal and $\operatorname{Im} \lambda > \operatorname{Im} \mu$.
3. (Zero) If $X$ is infinite-dimensional, then $0 \in \operatorname{Sp}(K)$. Hence, if in addition $X$ is a well-orderably separable Banach space, $\operatorname{Sp}(K)$ is the union of $\{0\}$ and the set of all eigenvalues of $K$. If $X$ is finite-dimensional, then $\operatorname{Sp}(K)$ is the set of all eigenvalues of $K$, and $0$ belongs to it only when $K$ is not injective.
4. (Generalized eigenspaces) If $\lambda \in \mathbb{K}$ and $\lambda \ne 0$, then
   $$
   G = \bigcup_{k=1}^{\infty} \operatorname{Ker}(\lambda i_X - K)^k
   $$
   is a finite-dimensional subspace of $X$, and $G = \operatorname{Ker}(\lambda i_X - K)^k$ for some natural number $k$. Nothing is assumed about $X$. $G \ne \{0_X\}$ if and only if $\lambda$ is an eigenvalue of $K$. If $X$ is finite-dimensional and $d = \dim_{\mathbb{K}} X$, then $G = \operatorname{Ker}(\lambda i_X - K)^d$.
5. (The adjoint) If $X$ is a well-orderably separable Banach space, then $\operatorname{Sp}(K') = \operatorname{Sp}(K)$, and for every nonzero $\lambda \in \mathbb{K}$ and every natural number $k$
   $$
   \begin{aligned}
   &\dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_{X'} - K')^k \\
   &\quad = \dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_X - K)^k.
   \end{aligned}
   $$
6. (The separable case) If $X$ is a separable Banach space, then (2), the second sentence of (3), and (5) hold without further assumptions.
:::

## 직관

행렬의 스펙트럼은 유한 개의 고윳값입니다. 일반 작용소의 스펙트럼은 원판처럼 속이 찰 수도 있고 고윳값이 하나도 없을 수도 있습니다. 콤팩트 작용소는 행렬에 가깝습니다. $0$이 아닌 스펙트럼은 고윳값뿐이고, 무한히 많더라도 $0$으로만 모입니다.

큰 고윳값이 많을 수 없는 까닭은 공의 개수로 셀 수 있습니다. 서로 다른 고윳값의 고유벡터를 하나씩 더해 가며 부분공간을 키웁니다. 단계마다 앞의 부분공간에서 거리가 $1$인 단위벡터를 잡으면, 고윳값의 크기가 모두 $\varepsilon$ 이상일 때 $K$가 그 벡터들을 서로 $\varepsilon$ 이상 떨어뜨려 놓습니다. 콤팩트 작용소의 상에는 그런 점이 공의 개수만큼밖에 없습니다.

$0$은 특별합니다. 공간이 무한차원이면 $0$은 언제나 스펙트럼에 들지만, 고윳값일 수도 있고 아닐 수도 있습니다. 공간이 유한차원이면 모든 작용소가 콤팩트이고, $0$은 작용소가 단사가 아닐 때만 스펙트럼에 듭니다. 항등함수의 스펙트럼에는 $0$이 없습니다.

(2)의 늘어놓기에 규칙을 적은 까닭은, 집합을 수열로 적을 때 고르는 일이 남지 않게 하려는 것입니다. 크기가 같은 고윳값은 유한 개뿐이므로 실수부와 허수부를 차례로 견주면 순서가 정해집니다.

힐베르트 공간에서는 [[fredholm-alternative|프레드홀름 양자택일]]의 (3)이 정렬 가분 없이 (2)의 (i)에 해당하는 것을 줍니다. 자기수반작용소이면 공간을 서로 직교하는 고유공간들로 나눌 수도 있습니다([[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]). 여기서는 그런 분해를 말하지 않습니다.

## 증명

:::idea
(1)은 고유벡터가 생성하는 부분공간의 사슬에 거리가 $1$인 단위벡터를 넣는다. (2)는 리스 이론의 "단사이면 가역"과 (1)을 합친다. (4)와 (5)는 $(\lambda i_X - K)^k$가 다시 $\lambda^k i_X$에서 콤팩트 작용소를 뺀 꼴이라는 데서 나온다.
:::

:::hint
$Y_j$를 처음 $j$개의 고유벡터가 생성하는 부분공간이라 하면 $(\lambda_j i_X - K)(Y_j) \subseteq Y_{j-1}$이다.
:::

:::hint
(2)의 (iii)에서, $\lambda$보다 앞에 놓여야 하는 원소는 절댓값이 $|\lambda|$ 이상이므로 유한 개이다.
:::

:::proof
$C = \{x \in X : \lVert x \rVert_X \le 1\}$이라 하자.

**(1).** $K(C)$는 완전유계이므로 그런 $m$이 있다. $\lambda_1, \dots, \lambda_q$가 절댓값이 $\varepsilon$ 이상인 서로 다른 고윳값이라 하자. 체 위의 고윳값과 대각화의 (3)의 (iv)와 (ii)에 의해 $v_j$가 $\lambda_j$에 속하는 고유벡터인 일차독립인 열 $v_1, \dots, v_q$가 있다. $Y_0 = \{0_X\}$이라 하고 $v_1, \dots, v_j$가 생성하는 부분공간을 $Y_j$라 하자. $Y_{j-1} \ne Y_j$이므로 [[compact-unit-ball-and-finite-dimension|단위 공이 콤팩트인 노름공간은 유한차원이다]]의 (2)에 의해 $\operatorname{dist}(z_j, Y_{j-1}) = 1$인 단위벡터 $z_j \in Y_j$가 있다. $K(Y_j) \subseteq Y_j$이고 $(\lambda_j i_X - K)v_j = 0_X$이므로 $(\lambda_j i_X - K)(Y_j) \subseteq Y_{j-1}$이다. $i < j$이면
$$
\begin{aligned}
&Kz_j - Kz_i = \lambda_j z_j - w, \\
&w = (\lambda_j i_X - K)z_j + Kz_i
\end{aligned}
$$
이고 $w \in Y_{j-1}$이므로
$$
\begin{aligned}
\lVert Kz_j - Kz_i \rVert_X &= |\lambda_j|\, \lVert z_j - \lambda_j^{-1}w \rVert_X \\
&\ge |\lambda_j| \ge \varepsilon
\end{aligned}
$$
이다. 반지름이 $\varepsilon/2$인 열린 공 하나에 든 두 점의 거리는 $\varepsilon$보다 작으므로 $Kz_1, \dots, Kz_q$는 서로 다른 공에 든다. 따라서 $q \le m$이다.

**(2).** (i) $\lambda \in \Lambda$이면 $\lambda i_X - K$는 가역이 아니므로 [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (5)에 의해 단사가 아니다. 곧 $\lambda$는 고윳값이다.

(ii)와 (iii). (iii)에 적은 관계를 "$\lambda$가 $\mu$보다 앞선다"고 하자. $\Lambda$의 서로 다른 두 원소는 절댓값, 실수부, 허수부 가운데 하나가 다르므로 정확히 한쪽이 앞서고, 이 관계는 추이적이다. $\lambda \in \Lambda$보다 앞서는 $\Lambda$의 원소는 절댓값이 $|\lambda|$ 이상인 고윳값이므로 (1)에 의해 유한 개이다. 그 개수에 $1$을 더한 수를 $\lambda$의 번호라 하자. $\lambda$가 $\mu$보다 앞서면 $\lambda$의 번호가 $\mu$의 번호보다 작으므로 서로 다른 원소의 번호는 다르다. 번호가 $n$인 원소보다 앞서는 $n - 1$개의 원소의 번호는 서로 다르고 $n$보다 작은 자연수이므로 정확히 $1, \dots, n - 1$이다. 따라서 번호 전체의 집합은 공집합이거나 어떤 $\{1, \dots, N\}$이거나 $\mathbb{N}$이고, 번호가 $n$인 원소를 $\lambda_n$이라 하면 (iii)의 늘어놓기가 된다. (iii)의 조건을 만족하는 늘어놓기에서 $\lambda$의 자리는 $\lambda$보다 앞서는 원소의 개수에 $1$을 더한 수이므로 하나뿐이다.

$\Lambda$가 무한집합이고 $(\lambda_n)$이 $\Lambda$를 서로 다른 항으로 남김없이 늘어놓은 아무 수열이라 하자. 실수 $\varepsilon > 0$마다 $|\lambda_n| \ge \varepsilon$인 $n$은 (1)에 의해 유한 개이므로 $(\lambda_n)$은 $0$으로 수렴한다.

**(3).** $X$가 무한차원이면 콤팩트 작용소의 (7)에 의해 $0 \in \operatorname{Sp}(K)$이다. 고윳값은 작용소의 스펙트럼의 (1)에 의해 모두 $\operatorname{Sp}(K)$에 들고, (2)의 (i)에 의해 $0$이 아닌 원소는 고윳값이므로 둘째 문장이 나온다. $X$가 유한차원인 경우는 작용소의 스펙트럼의 (1)이고, $0$이 고윳값인 것은 $K$가 단사가 아니라는 것이다.

**(4).** 리스 이론의 (1)에 의해 핵 $\operatorname{Ker}(\lambda i_X - K)^k$는 모두 유한차원이고 어느 $k$부터 모두 같으므로 $G$는 그 하나와 같다. $\lambda$가 고윳값이 아니면 $\lambda i_X - K$가 단사이므로 그 거듭제곱도 단사이고 $G = \{0_X\}$이다. 고윳값이면 고유벡터가 $G$에 든다. $X$가 유한차원이고 $d = \dim_{\mathbb{K}} X$라 하자. 핵의 사슬은 처음으로 이웃한 둘이 같아질 때까지 단계마다 차원이 적어도 $1$씩 늘므로, $0 \le k \le d$인 어떤 $k$에서 이웃한 둘이 같다. 따라서 $G = \operatorname{Ker}(\lambda i_X - K)^d$이다.

**(5).** 첫 등식은 쌍대작용소의 (7)이다. $k$를 자연수라 하자. $S = \lambda i_X - K$라 하고 이항정리로 $S^k$를 펼쳐
$$
\begin{aligned}
&K_k = -\sum_{j=1}^{k} \binom{k}{j} \\
&\qquad \cdot\, \lambda^{k-j} (-1)^j K^j
\end{aligned}
$$
로 두면 $S^k = \lambda^k i_X - K_k$이고, $K_k$는 콤팩트 작용소의 (3)에 의해 콤팩트 작용소이다. 쌍대작용소의 (2)의 (i)에 의해 $(S^k)' = (S')^k = (\lambda i_{X'} - K')^k$이다. [[fredholm-alternative-in-a-banach-space|바나흐 공간의 프레드홀름 양자택일]]의 (2)를 $\lambda^k$와 $K_k$에 쓰면 두 핵의 차원이 같다.

**(6).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[고윳값이 미리 준 수열인 작용소]
$\mathrm{c}_0(\mathbb{N})$의 원소 $a$를 아무것이나 잡읍시다. $\ell^p(\mathbb{N})$($1 \le p < \infty$)의 곱셈 작용소 $\mathsf{M}_a$는 콤팩트이고, 고윳값은 정확히 $a$의 값들입니다. 스펙트럼은 그 값들에 $0$을 더한 집합입니다. $a(n) = 1/n$이면 (2)의 늘어놓기는 $1, 1/2, 1/3, \dots$이고 $0$은 고윳값이 아니지만 스펙트럼에 듭니다. $a$가 $1, 0, 0, \dots$이면 $0$은 고윳값입니다.
:::

:::example[고윳값이 없는 콤팩트 작용소]
$\ell^2(\mathbb{N})$에서 $Ke_n = (1/n)e_{n+1}$로 정한 $K$는 콤팩트입니다. 곱셈 작용소를 먼저 쓰고 오른쪽으로 민 것이기 때문입니다. $Kx = \lambda x$이면 첫 좌표에서 $0 = \lambda x(1)$이고, 다음 좌표에서 $x(n)/n = \lambda x(n + 1)$입니다. $\lambda \ne 0$이면 모든 좌표가 차례로 $0$이고, $\lambda = 0$이면 $x(n)/n = 0$입니다. 고윳값이 없으므로 $\operatorname{Sp}(K) = \{0\}$입니다. (2)의 $\Lambda$가 공집합인 경우입니다.
:::

:::counterexample[유한차원에서는 $0$이 빠질 수 있다]
$X = \mathbb{K}^2$에서는 모든 선형사상이 콤팩트 작용소입니다. 항등함수의 스펙트럼은 $\{1\}$이고 $0$을 갖지 않습니다. $\mathbb{K} = \mathbb{R}$에서 $(x, y)$를 $(-y, x)$로 보내는 사상은 실수인 고윳값이 없으므로 스펙트럼이 공집합입니다. $X = \{0_X\}$의 유일한 작용소도 스펙트럼이 공집합입니다.
:::

:::counterexample[콤팩트가 아니면 큰 고윳값이 무한히 많을 수 있다]
$\ell^2(\mathbb{N})$의 왼쪽 밀기 $\mathsf{S}_{-}$의 고윳값은 $|\lambda| < 1$인 모든 $\lambda$입니다. 절댓값이 $1/2$ 이상인 고윳값이 무한히 많습니다. 스펙트럼에는 $|\lambda| = 1$인 수도 들지만 그것은 고윳값이 아닙니다. (1)과 (2)의 (i)이 모두 깨집니다.
:::

## 확인 질문

:::check[$\mathbb{K} = \mathbb{R}$이면 (2)의 (iii)의 규칙은 어떻게 읽는가?]
실수의 실수부는 자신이고 허수부는 $0$입니다. 절댓값이 큰 것이 앞서고, 절댓값이 같은 $\lambda$와 $-\lambda$에서는 양수가 앞섭니다. 예컨대 $\Lambda = \{1, -1, 1/2\}$이면 $1, -1, 1/2$의 차례입니다.
:::

:::check[(1)에서 $\varepsilon$을 작용소 노름보다 크게 잡으면 어떻게 되는가?]
고윳값의 절댓값은 작용소 노름 이하이므로 그런 고윳값은 없습니다. 개수 $0$은 어떤 $m$보다도 크지 않으므로 (1)은 성립합니다. $\varepsilon/2$가 작용소 노름보다 크면 $0_X$을 중심으로 하는 공 하나로 덮이므로 $m = 1$로 둘 수 있고, (1)은 그런 고윳값이 하나 이하라고만 말합니다.
:::
