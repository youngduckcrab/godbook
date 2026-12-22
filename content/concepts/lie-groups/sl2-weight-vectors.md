---
title: sl₂(ℂ)의 표현과 H의 고유벡터
title_en: Eigenvectors of H in Representations of sl₂(ℂ)
aliases: [sl2 의 무게 벡터, 올림 사상과 내림 사상, 최고 무게 벡터, weight vector, highest weight vector, raising and lowering operators]
kind: lemma
field: lie-groups
msc: ["17B10"]
level: undergrad
summary: 𝔰𝔩₂(ℂ) 의 표현에서 σ(X) 와 σ(Y) 는 σ(H) 의 고윳값을 2 만큼 올리고 내린다. σ(X) 의 핵에 드는 고유벡터에서 σ(Y) 를 되풀이해 얻는 벡터들의 식을 구하고, 영공간이 아닌 표현에는 그런 고유벡터가 있으며 그 고윳값이 0 이상인 정수임을 보인다.
requires: [set, function, mathematical-induction, well-ordering-principle, recursion-theorem, finite-set, maximum-of-finite-set, real-order-axioms, complex-number, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, complex-matrices-have-eigenvalues, invariant-subspace-over-a-field, lie-algebra, representation-of-a-lie-algebra]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "5장 Basic Representation Theory, 4절 The Irreducible Representations of su(2), Lemma 5.10 과 그 증명, p.76–77, (5.7)–(5.9), Lemma 5.11, p.77, 그 증명과 뒤의 글, p.78"
    checked: original
    note: "(1)이 Lemma 5.10, (2)가 (5.8)과 Lemma 5.11 이다. 출처는 V 가 기약인 경우에 이 계산을 하지만 이 부분에서 기약을 쓰지 않는다. 출처는 σ(X) 의 계수를 kλ − k(k − 1) 로 적고, 이 항목의 k(λ − k + 1) 과 같은 값이다. (3)을 출처는 고유벡터에 σ(X) 를 되풀이하면 고윳값이 서로 다른 고유벡터가 무한히 나올 수 없다는 것으로 얻고, 이 항목은 고윳값 가운데 실수부가 가장 큰 것을 잡는다. (4)의 앞부분은 Lemma 5.11 뒤의 글(p.78)에 있다."
  - ref: etingof-lie-groups
    loc: "11절 Representations of Lie groups and Lie algebras, 11.4 Representations of sl_2, Theorem 11.16 (ii)와 그 증명, p.63–64, (iii)의 증명, p.64"
    checked: original
    note: "Theorem 11.16 의 (ii)는 V ≠ 0 이면 Ker(e) ≠ 0 이고 h 가 Ker(e) 위에서 0 이상인 정수의 고윳값으로 대각화된다고 진술한다. 증명은 일반화된 고유공간의 분해로 e 가 멱영임을 보인다. 이 항목의 (3), (4)는 그 가운데 고유벡터 하나에 관한 부분만 다룬다. (iii)의 증명에 있는 h w_m = (λ − 2m)w_m, e w_m = m(λ − m + 1)w_{m−1} 이 (2)이다(출처의 m 이 이 항목의 k 이다)."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$(V, \sigma)$가 리 대수 $\mathfrak{sl}_2(\mathbb{C})$의 [[representation-of-a-lie-algebra|표현]]이고, $H$, $X$, $Y$는 그 항목의 (6)의 것이라 하자. $\mathsf{h} = \sigma(H)$, $\mathsf{e} = \sigma(X)$, $\mathsf{f} = \sigma(Y)$로 쓴다. 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. $\lambda \in \mathbb{C}$이고 $v \in V$이며 $\mathsf{h}v = \lambda v$라 하자. ($v = 0_V$도 허락한다.) 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

1. (고윳값을 올리고 내리기) $\mathsf{h}(\mathsf{e}v) = (\lambda + 2)\mathsf{e}v$이고 $\mathsf{h}(\mathsf{f}v) = (\lambda - 2)\mathsf{f}v$이다. 따라서 $\mathsf{e}v$는 $0_V$이거나 $\lambda + 2$에 속하는 $\mathsf{h}$의 고유벡터이고, $\mathsf{f}v$는 $0_V$이거나 $\lambda - 2$에 속하는 $\mathsf{h}$의 고유벡터이다.
2. ($\mathsf{f}$를 되풀이해 얻는 벡터) $\mathsf{e}v = 0_V$라 하고, $0$ 이상인 정수 $k$마다 $V$의 원소 $u_k$를 $u_0 = v$, $u_{k+1} = \mathsf{f}u_k$로 [[recursion-theorem|재귀적으로 정하자]]. 그러면
   - (i) 모든 정수 $k \ge 0$에서 $\mathsf{h}u_k = (\lambda - 2k)u_k$이다.
   - (ii) $\mathsf{e}u_0 = 0_V$이고, 모든 정수 $k \ge 1$에서
     $$
     \mathsf{e}u_k = k(\lambda - k + 1)u_{k-1}
     $$
     이다.
3. (올릴 수 없는 고유벡터의 존재) $V \ne \{0_V\}$이면, 어떤 $\mu \in \mathbb{C}$와 $w \in V$에 대하여 $w \ne 0_V$, $\mathsf{h}w = \mu w$, $\mathsf{e}w = 0_V$이다.
4. (고윳값은 $0$ 이상인 정수) (2)에서 $v \ne 0_V$라 하자. 그러면 $u_m \ne 0_V$이고 $u_{m+1} = 0_V$인 정수 $m \ge 0$이 정확히 하나 있다. 이 $m$에 대하여
   - (i) $\lambda = m$이다.
   - (ii) $k \le m$이면 $u_k \ne 0_V$이고, $k > m$이면 $u_k = 0_V$이다.
   - (iii) 길이 $m + 1$인 열 $u_0, u_1, \dots, u_m$은 일차독립이고, $\operatorname{span}_{\mathbb{C}}(u_0, \dots, u_m)$은 $V$의 $\sigma$-불변 부분공간이다. 특히 $m + 1 \le \dim_{\mathbb{C}} V$이다.
:::

:::english
Let $(V, \sigma)$ be a representation of the Lie algebra $\mathfrak{sl}_2(\mathbb{C})$, and let $H$, $X$, $Y$ be those of (6) of the entry on representations of a Lie algebra. Write $\mathsf{h} = \sigma(H)$, $\mathsf{e} = \sigma(X)$, $\mathsf{f} = \sigma(Y)$. Eigenvalues and eigenvectors are those of the entry on eigenvalues over a field. Let $\lambda \in \mathbb{C}$ and $v \in V$ with $\mathsf{h}v = \lambda v$. ($v = 0_V$ is allowed.) Integers and real numbers written in the place of a complex number are read by the convention of (3) of the entry on the field of complex numbers.

1. (Raising and lowering eigenvalues) $\mathsf{h}(\mathsf{e}v) = (\lambda + 2)\mathsf{e}v$ and $\mathsf{h}(\mathsf{f}v) = (\lambda - 2)\mathsf{f}v$. Hence $\mathsf{e}v$ is $0_V$ or an eigenvector of $\mathsf{h}$ belonging to $\lambda + 2$, and $\mathsf{f}v$ is $0_V$ or an eigenvector of $\mathsf{h}$ belonging to $\lambda - 2$.
2. (Vectors obtained by repeating $\mathsf{f}$) Suppose $\mathsf{e}v = 0_V$, and for each integer $k \ge 0$ define $u_k \in V$ recursively by $u_0 = v$, $u_{k+1} = \mathsf{f}u_k$. Then
   - (i) $\mathsf{h}u_k = (\lambda - 2k)u_k$ for every integer $k \ge 0$.
   - (ii) $\mathsf{e}u_0 = 0_V$, and for every integer $k \ge 1$,
     $$
     \mathsf{e}u_k = k(\lambda - k + 1)u_{k-1}.
     $$
3. (Existence of an eigenvector that cannot be raised) If $V \ne \{0_V\}$, there are $\mu \in \mathbb{C}$ and $w \in V$ with $w \ne 0_V$, $\mathsf{h}w = \mu w$ and $\mathsf{e}w = 0_V$.
4. (The eigenvalue is a nonnegative integer) Suppose $v \ne 0_V$ in (2). Then there is exactly one integer $m \ge 0$ with $u_m \ne 0_V$ and $u_{m+1} = 0_V$. For this $m$,
   - (i) $\lambda = m$.
   - (ii) $u_k \ne 0_V$ if $k \le m$, and $u_k = 0_V$ if $k > m$.
   - (iii) The sequence $u_0, u_1, \dots, u_m$ of length $m + 1$ is linearly independent, and $\operatorname{span}_{\mathbb{C}}(u_0, \dots, u_m)$ is a $\sigma$-invariant subspace of $V$. In particular $m + 1 \le \dim_{\mathbb{C}} V$.
:::

## 직관

$\mathsf{h}$의 고윳값을 층수로 보면 $\mathsf{e}$는 두 층 올라가는 사다리, $\mathsf{f}$는 두 층 내려가는 사다리입니다. 고유벡터에 $\mathsf{e}$를 쓰면 고윳값이 $2$ 큰 고유벡터가 되거나 $0_V$이 되고, $\mathsf{f}$를 쓰면 $2$ 작은 고유벡터가 되거나 $0_V$이 됩니다.

공간이 유한차원이면 층은 유한 개뿐이므로 사다리는 위로도 아래로도 끝이 있습니다. 맨 위에서는 $\mathsf{e}$가 벡터를 $0_V$로 보내고, 거기서 $\mathsf{f}$로 내려오다 보면 어느 순간 $0_V$이 됩니다. (2)의 (ii)는 내려온 벡터를 다시 $\mathsf{e}$로 올리면 바로 위의 벡터의 배수가 된다는 것이고, 그 배수 $k(\lambda - k + 1)$이 정확히 적혀 있습니다. 내려가기가 $m$층 뒤에 끝난다는 사실을 이 식에 넣으면 맨 위의 고윳값이 바로 그 $m$이어야 함이 나옵니다.

유한차원이라는 가정은 (3)과 (4)에서 쓰입니다. (1)과 (2)의 계산에는 관계식만 쓰입니다.

## 증명

:::idea
관계식 $\mathsf{h}\mathsf{e} = \mathsf{e}\mathsf{h} + 2\mathsf{e}$, $\mathsf{h}\mathsf{f} = \mathsf{f}\mathsf{h} - 2\mathsf{f}$, $\mathsf{e}\mathsf{f} = \mathsf{f}\mathsf{e} + \mathsf{h}$를 고유벡터에 쓴다. (3)은 고윳값이 유한 개라는 것, (4)는 $\mathsf{e}u_{m+1} = 0_V$에서 나온다.
:::

:::hint
(3)에서는 고윳값 가운데 실수부가 가장 큰 것 $\mu$를 잡는다. $\mu + 2$는 고윳값일 수 있는가?
:::

:::hint
(4)의 (i)에서는 $u_{m+1} = 0_V$의 양쪽에 $\mathsf{e}$를 쓰고 (2)의 (ii)에 $k = m + 1$을 넣는다.
:::

:::proof
[[representation-of-a-lie-algebra|리 대수의 표현]]의 (7)의 (i)에 의해, 합성을 이어 쓰면
$$
\begin{aligned}
\mathsf{h}\mathsf{e} &= \mathsf{e}\mathsf{h} + 2\mathsf{e}, \\
\mathsf{h}\mathsf{f} &= \mathsf{f}\mathsf{h} - 2\mathsf{f}, \\
\mathsf{e}\mathsf{f} &= \mathsf{f}\mathsf{e} + \mathsf{h}
\end{aligned}
$$
이다.

**1의 증명.** $\mathsf{h}(\mathsf{e}v) = \mathsf{e}(\mathsf{h}v) + 2\mathsf{e}v = \lambda\,\mathsf{e}v + 2\mathsf{e}v = (\lambda + 2)\mathsf{e}v$이고, $\mathsf{h}(\mathsf{f}v) = \mathsf{f}(\mathsf{h}v) - 2\mathsf{f}v = (\lambda - 2)\mathsf{f}v$이다.

**2의 증명.** 둘 다 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. (i) $k = 0$이면 $\mathsf{h}v = \lambda v$이다. $\mathsf{h}u_k = (\lambda - 2k)u_k$이면 (1)을 $u_k$와 $\lambda - 2k$에 써서 $\mathsf{h}u_{k+1} = (\lambda - 2k - 2)u_{k+1} = (\lambda - 2(k+1))u_{k+1}$이다.

(ii) $\mathsf{e}u_0 = \mathsf{e}v = 0_V$이다. $k = 1$이면
$$
\begin{aligned}
\mathsf{e}u_1 &= \mathsf{e}(\mathsf{f}v) \\
&= \mathsf{f}(\mathsf{e}v) + \mathsf{h}v = \lambda u_0
\end{aligned}
$$
이고 $1 \cdot (\lambda - 1 + 1) = \lambda$이다. $k \ge 1$에서 등식이 성립하면, $\mathsf{f}u_{k-1} = u_k$와 (i)에 의해
$$
\begin{aligned}
\mathsf{e}u_{k+1} &= \mathsf{f}(\mathsf{e}u_k) + \mathsf{h}u_k \\
&= k(\lambda - k + 1)u_k \\
&\quad + (\lambda - 2k)u_k
\end{aligned}
$$
이고, 계수는 $k\lambda - k^2 + k + \lambda - 2k = (k + 1)\lambda - k(k + 1) = (k + 1)(\lambda - (k + 1) + 1)$이다.

**3의 증명.** $V \ne \{0_V\}$이므로 $\dim_{\mathbb{C}} V \ge 1$이다([[dimension-over-a-field|체 위의 차원]]의 (6)). [[complex-matrices-have-eigenvalues|복소 선형사상의 고윳값]]의 (3), (4)에 의해 $\mathsf{h}$의 고윳값 전체의 집합 $E$는 공집합이 아닌 유한집합이다. 따라서 실수의 집합 $\{\operatorname{Re} \mu : \mu \in E\}$도 공집합이 아닌 유한집합이고 최댓값을 갖는다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 실수부가 그 최댓값인 $\mu \in E$와, $\mu$에 속하는 $\mathsf{h}$의 고유벡터 $w$를 하나 잡자. (1)에 의해 $\mathsf{h}(\mathsf{e}w) = (\mu + 2)\mathsf{e}w$이다. $\mathsf{e}w \ne 0_V$이면 $\mu + 2 \in E$인데, $\operatorname{Re}(\mu + 2) = \operatorname{Re} \mu + 2 > \operatorname{Re} \mu$이므로 최댓값이라는 것과 어긋난다. 따라서 $\mathsf{e}w = 0_V$이다.

**4의 증명.** $d = \dim_{\mathbb{C}} V$라 하자. $u_0, u_1, \dots, u_d$ 가운데 어느 것도 $0_V$이 아니라면, (2)의 (i)에 의해 길이 $d + 1$인 열 $\lambda, \lambda - 2, \dots, \lambda - 2d$의 모든 항이 $\mathsf{h}$의 고윳값이고 서로 다르다. 이것은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (iii)과 어긋난다. 그래서 $u_k = 0_V$인 정수 $k \ge 0$이 있다. $u_0 = v \ne 0_V$이므로 그런 $k$는 모두 $1$ 이상이고, [[well-ordering-principle|정렬 원리]]에 의해 그 가운데 가장 작은 것 $k_0$이 있다. $m = k_0 - 1$로 두면 $m \ge 0$이고, $k \le m$이면 $u_k \ne 0_V$이다. $u_{m+1} = 0_V$이고 $\mathsf{f}0_V = 0_V$이므로 귀납에 의해 $k > m$이면 $u_k = 0_V$이다. 이것이 (ii)이다. $m'$도 $u_{m'} \ne 0_V$이고 $u_{m'+1} = 0_V$이면 (ii)에 의해 $m' \le m$이고 $m' + 1 > m$이므로 $m' = m$이다.

(i) (2)의 (ii)에 $k = m + 1$을 넣으면
$$
\begin{aligned}
0_V &= \mathsf{e}u_{m+1} \\
&= (m + 1)(\lambda - m)u_m
\end{aligned}
$$
이다. $u_m \ne 0_V$이고 $\mathbb{C}$에서 $m + 1 \ne 0$이므로 $\lambda = m$이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)).

(iii) $u_0, \dots, u_m$은 $\mathsf{h}$의 서로 다른 고윳값 $m, m - 2, \dots, -m$에 속하는 고유벡터이므로 일차독립이다(체 위의 고윳값과 대각화의 (3)의 (ii)). 따라서 $m + 1 \le d$이다(체 위의 차원의 (5)의 (i)). $0 \le k \le m$이면 $\mathsf{h}u_k$, $\mathsf{e}u_k$, $\mathsf{f}u_k$는 (2)와 $\mathsf{f}u_k = u_{k+1}$, $u_{m+1} = 0_V$에 의해 모두 $\operatorname{span}_{\mathbb{C}}(u_0, \dots, u_m)$에 속한다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 (1)의 (vi)에 의해 이 생성은 $\mathsf{h}$, $\mathsf{e}$, $\mathsf{f}$에 대하여 불변이고, 리 대수의 표현의 (7)의 (ii)에 의해 $\sigma$-불변이다. $\blacksquare$
:::

## 예시와 반례

:::example[딸림 표현에서 H의 고유벡터]
$\mathfrak{sl}_2(\mathbb{C})$의 딸림 표현에서 $\mathsf{h} = \operatorname{ad}(H)$이고 $[H, H] = O$, $[H, X] = 2X$, $[H, Y] = -2Y$이므로 $H$, $X$, $Y$는 고윳값 $0$, $2$, $-2$에 속하는 고유벡터입니다. $v = X$는 $\mathsf{e}X = [X, X] = O$를 만족합니다. $u_0 = X$에서 시작하면
$$
\begin{aligned}
u_1 &= [Y, X] = -H, \\
u_2 &= [Y, -H] = -2Y, \\
u_3 &= [Y, -2Y] = O
\end{aligned}
$$
입니다. 따라서 $m = 2$이고 (4)의 (i)대로 $\lambda = 2$입니다. (2)의 (ii)는 $\mathsf{e}u_1 = 1 \cdot 2\,u_0 = 2X$와 $\mathsf{e}u_2 = 2 \cdot 1\,u_1 = -2H$라고 말하고, 직접 계산한 $[X, -H] = 2X$, $[X, -2Y] = -2H$와 맞습니다.
:::

:::counterexample[무한차원 공간에서 끝나지 않는 내려가기]
$V$를 $0$ 이상인 정수 전체의 집합에서 $\mathbb{C}$로의 함수 전체라 하고 점마다의 덧셈과 스칼라배를 줍니다. $\lambda \in \mathbb{C}$에 대하여 $a \in V$에서
$$
\begin{aligned}
(\mathsf{h}a)(n) &= (\lambda - 2n)a(n), \\
(\mathsf{e}a)(n) &= (n + 1)(\lambda - n)a(n + 1), \\
(\mathsf{f}a)(n) &= a(n - 1) \quad (n \ge 1), \\
(\mathsf{f}a)(0) &= 0
\end{aligned}
$$
로 두면 세 사상은 선형입니다. $(\mathsf{e}(\mathsf{f}a))(n) = (n + 1)(\lambda - n)a(n)$이고 $(\mathsf{f}(\mathsf{e}a))(n) = n(\lambda - n + 1)a(n)$이므로 차는 $(\lambda - 2n)a(n)$입니다. 나머지 두 관계식도 $n$에서의 값을 비교하면 성립합니다. 그러나 $0$에서의 값이 $1$이고 나머지 값이 $0$인 $v$는 $\mathsf{h}v = \lambda v$, $\mathsf{e}v = 0$을 만족하고, $u_k$는 $k$에서의 값이 $1$이고 나머지 값이 $0$인 함수여서 언제나 $0$이 아닙니다. $\lambda = 1/2$이어도 됩니다. $V$가 유한차원이 아니므로 이것은 표현의 정의에 들지 않고, (4)에서 유한차원이라는 가정을 뺄 수 없음을 보여 줍니다.
:::

## 확인 질문

:::check[$\mathsf{e}v = 0_V$이면서 $\mathsf{f}v = 0_V$인 고유벡터 $v$의 고윳값은 얼마인가?]
$0$입니다. $v \ne 0_V$이고 $u_1 = \mathsf{f}v = 0_V$이므로 (4)의 $m$은 $0$이고 $\lambda = 0$입니다. 관계식으로 바로 보아도 $\lambda v = \mathsf{h}v = \mathsf{e}(\mathsf{f}v) - \mathsf{f}(\mathsf{e}v) = 0_V$입니다.
:::

:::check[$\lambda = 3$이고 $v \ne 0_V$, $\mathsf{e}v = 0_V$이면 $\mathsf{e}u_1$, $\mathsf{e}u_2$, $\mathsf{e}u_3$은 각각 무엇인가?]
$\mathsf{e}u_1 = 1 \cdot 3\,u_0 = 3u_0$, $\mathsf{e}u_2 = 2 \cdot 2\,u_1 = 4u_1$, $\mathsf{e}u_3 = 3 \cdot 1\,u_2 = 3u_2$입니다. (4)에 의해 $u_3 \ne 0_V$이고 $u_4 = 0_V$이며, 식 $4(3 - 4 + 1)u_3 = 0_V$와 맞습니다.
:::
