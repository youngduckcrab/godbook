---
title: 비퇴화 임계점과 모스 지수
title_en: "Nondegenerate Critical Points and the Morse Index"
aliases: ["비퇴화 임계점", "퇴화 임계점", "모스 지수", "모스 함수", "nondegenerate critical point", "degenerate critical point", "Morse index", "Morse function"]
kind: definition
field: low-dimensional-topology
msc: ["57R70", "58K05"]
level: undergrad
summary: "다양체 위의 매끄러운 실숫값 함수의 임계점에서 매개화로 옮긴 헤세 행렬이 가역이면 비퇴화 임계점이라 하고, 그 음의 관성지수를 모스 지수라 한다. 두 말이 매개화에 달려 있지 않다는 것, 비퇴화 임계점은 고립되어 있고 콤팩트 집합에는 유한 개뿐이라는 것, 지수로 극대와 극소를 읽는 방법을 진술한다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, regular-value-of-a-smooth-map, hessian-matrix, quadratic-form, sylvester-law-of-inertia, positive-definite-matrix, second-derivative-test-in-rn, invertible-matrix, determinant, determinant-and-invertibility, jacobian-matrix, partial-derivative, finite-sum-of-reals, subspace-topology, compact-space, extreme-value-theorem-for-compact-spaces]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "p. 32; Lemma 1.11 의 증명, Lemma 1.12, p. 33; Definition 5.33 과 그 뒤 문단, p. 118"
    checked: original
    note: "출처는 유클리드 공간의 열린집합에서 헤세 행렬식이 0 이 아닌 임계점을 비퇴화라 하고(p. 32), 이차형식이 음인 부분공간의 최대 차원을 지수라 하며(p. 33), Lemma 1.12 에서 미분동형과 합성하면 헤세 행렬이 합동인 행렬로 바뀐다는 것을 보인다. 이 항목의 정의와 (2)는 이것을 다양체의 매개화로 적은 것이다. p. 118 은 임계점이 모두 비퇴화인 함수를 모스 함수라 하고, 비퇴화 임계점이 고립되어 있으며 콤팩트이면 유한 개라는 것을 모스 보조정리에서 얻는다. 이 항목의 (5)는 편도함수를 성분으로 갖는 사상에 역함수 정리를 써서 얻고, 출처도 Lemma 1.11 의 증명(p. 33)에서 같은 사상에 역함수 정리를 쓴다. p. 118 은 콤팩트일 때 지수가 0 인 최소점과 지수가 m 인 최대점이 적어도 하나씩 있다는 것도 적는다. 임계점이 적어도 몇 개인지 묻는 확인 질문의 답이 이것을 쓴다. 차원이 0 인 경우의 약속은 이 항목에서 정했다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Definition 2.1.1, p. 17; Lemma 2.1.4, Lemma 2.1.5, p. 18"
    checked: original
    note: "비퇴화 임계점의 정의와, 접벡터를 나타내는 곡선을 따라 두 번 미분하는 설명이 p. 17 에 있다((4)에 해당). Lemma 2.1.5 는 비퇴화 임계점이 고립되어 있다는 것이고, 편도함수들이 국소좌표가 된다는 Lemma 2.1.4 에서 얻는다. 그 옆의 메모는 고립되지 않은 퇴화 임계점의 예로 영함수를 든다. 반례 '퇴화 임계점은 고립되어 있을 수도, 아닐 수도 있다'의 앞의 예와 같은 발상이다."
  - ref: martelli-geometric-topology
    loc: "9.2.4 Alexander theorem, p.274"
    checked: original
    note: "공간 안의 닫힌 곡면 위의 높이 함수에 대해 모스 함수를 정한다. 임계점이 유한 개이고 헤세 행렬이 모두 비특이라는 것이며, 이 조건이 좌표에 따르지 않는다고 적는다. 헤세 행렬의 부호수에 따라 극소, 안장, 극대로 나누고 지수를 0, 1, 2 로 한다. 이 항목의 정의를 2차원에서 본 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 함수와 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], $p$를 지나는 $M$ 안의 매끄러운 곡선은 [[tangent-space-of-a-manifold|다양체의 접공간]], 실숫값 함수의 임계점은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것이다. $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]], $q_H$는 [[quadratic-form|쌍선형 형식과 이차형식]], 양의 관성지수 $n_+(H)$와 음의 관성지수 $n_-(H)$는 [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 것이다. $N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이고, $f : M \to \mathbb{R}$는 매끄럽다. $M$에는 [[subspace-topology|부분공간위상]]을 준다.

**비퇴화 임계점과 모스 지수.** $m \ge 1$이고 $p$가 $f$의 임계점이라 하자. $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이고 $\psi(u) = p$일 때 $H = \operatorname{Hess}(f \circ \psi)(u)$로 둔다. $H$는 $m \times m$ 대칭행렬이다. $H$가 [[invertible-matrix|가역]]이면 $p$를 $f$의 **비퇴화 임계점**(nondegenerate critical point)이라 하고, 이때 $n_-(H)$를 $p$에서의 $f$의 **모스 지수**(Morse index), 줄여서 지수라 한다. $H$가 가역이 아니면 $p$를 **퇴화 임계점**(degenerate critical point)이라 한다. 아래 (2)에 의해 이 말들은 $\psi$를 무엇으로 잡아도 같다. $m = 0$이면 $M$의 모든 점은 $f$의 임계점이고, 모든 점을 모스 지수가 $0$인 비퇴화 임계점이라 한다.

**모스 함수.** $f$의 임계점이 모두 비퇴화이면 $f$를 $M$ 위의 **모스 함수**(Morse function)라 한다. 임계점이 없는 함수도 모스 함수이다.

이차형식이나 상자가 비퇴화라는 것은 다른 말이고, 거듭제곱의 지수나 부분군의 지수도 모스 지수와 다른 것이다.

다음이 성립한다. (1)–(3)에서 $m \ge 1$이고, $\psi$, $u$, $H$는 위와 같다.

1. (임계점의 판정) $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이고 $\psi(u) = p$이면, $p$가 $f$의 임계점인 것은 정확히 모든 $j \in \{1, \dots, m\}$에서 $\partial_j(f \circ \psi)(u) = 0$일 때이다.
2. (매개화를 바꾸면) $p$가 $f$의 임계점이고 $\psi_1$, $\psi_2$가 $M$의 $m$차원 국소 매개화이며 $\psi_1(u_1) = \psi_2(u_2) = p$라 하자. $H_i = \operatorname{Hess}(f \circ \psi_i)(u_i)$이고 $S$가 $\psi_2^{-1} \circ \psi_1$의 $u_1$에서의 [[jacobian-matrix|야코비 행렬]]이면, $S$는 가역이고
   $$
   H_1 = S^TH_2S
   $$
   이다. 따라서 $H_1$이 가역인 것은 정확히 $H_2$가 가역일 때이고, $n_-(H_1) = n_-(H_2)$이다. 특히 $M$이 $\mathbb{R}^m$의 열린집합이면 $H = \operatorname{Hess} f(p)$로 판정할 수 있다.
3. (행렬식의 부호) $p$가 비퇴화 임계점이고 그 지수가 $\lambda$이면 $n_+(H) = m - \lambda$이고 $(-1)^\lambda\det H > 0$이다.
4. (곡선을 따라 두 번 미분하기) $m \ge 1$이고 $p$가 $f$의 임계점이며 $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이고 $\gamma'(0) = D\psi(u)\xi$라 하자. 그러면
   $$
   (f \circ \gamma)''(0) = q_H(\xi)
   $$
   이다. 따라서 이 값은 $\gamma'(0)$만으로 정해진다.
5. (고립) $p$가 $f$의 비퇴화 임계점이면, $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 $M_0$에 있는 $f$의 임계점은 $p$뿐이다. $K \subseteq M$이 [[compact-space|콤팩트]]이고 $K$에 있는 $f$의 임계점이 모두 비퇴화이면 $K$에 있는 $f$의 임계점은 유한 개이다. 특히 콤팩트 다양체 위의 모스 함수의 임계점은 유한 개이다.
6. (극대와 극소) $p$가 $f$의 비퇴화 임계점이고 그 지수가 $\lambda$라 하자.
   - (i) $\lambda = 0$인 것은 정확히, $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 모든 $x \in M_0$에서 $f(p) \le f(x)$일 때이다. 이때 $M_0$을 $x \ne p$인 모든 $x \in M_0$에서 $f(p) < f(x)$이도록 잡을 수 있다.
   - (ii) $\lambda = m$인 것은 정확히, $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 모든 $x \in M_0$에서 $f(x) \le f(p)$일 때이다. 이때 $M_0$을 $x \ne p$인 모든 $x \in M_0$에서 $f(x) < f(p)$이도록 잡을 수 있다.
7. (옮기기)
   - (i) $c$가 $0$이 아닌 실수이고 $b$가 실수이면 $cf + b$의 비퇴화 임계점은 $f$의 비퇴화 임계점과 같다. $f$에서의 지수가 $\lambda$이면 $cf + b$에서의 지수는 $c > 0$일 때 $\lambda$이고 $c < 0$일 때 $m - \lambda$이다.
   - (ii) $M'$이 $m$차원 다양체이고 $h : M' \to M$이 매끄러운 미분동형이라 하자. $x \in M'$이 $f \circ h$의 비퇴화 임계점인 것은 정확히 $h(x)$가 $f$의 비퇴화 임계점일 때이고, 두 지수는 같다.
   - (iii) $M_1$이 $M$에서 열린집합이고 $p \in M_1$이면, $p$가 $f|_{M_1}$의 비퇴화 임계점인 것은 정확히 $f$의 비퇴화 임계점일 때이고, 두 지수는 같다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold with $m \ge 0$ and let $f : M \to \mathbb{R}$ be smooth. Suppose $m \ge 1$ and let $p$ be a critical point of $f$. Choose a local parametrization $\psi : U \to \mathbb{R}^N$ of $M$ with $\psi(u) = p$ and put $H = \operatorname{Hess}(f \circ \psi)(u)$, a symmetric $m \times m$ matrix. If $H$ is invertible, $p$ is a **nondegenerate critical point** of $f$, and the negative index of inertia $n_-(H)$ is the **Morse index** of $f$ at $p$. If $H$ is not invertible, $p$ is a **degenerate critical point**. By (2) none of this depends on $\psi$. If $m = 0$, every point of $M$ is critical, and we call every point a nondegenerate critical point of index $0$. If all critical points of $f$ are nondegenerate, $f$ is a **Morse function** on $M$; a function without critical points is a Morse function. A nondegenerate quadratic form or box is a different notion, and so are exponents and the index of a subgroup.

In (1)–(3) let $m \ge 1$, with $\psi$, $u$, $H$ as above.

1. (Criterion) If $\psi$ is a local parametrization of $M$ with $\psi(u) = p$, then $p$ is critical exactly when $\partial_j(f \circ \psi)(u) = 0$ for all $j$.
2. (Changing the parametrization) Let $p$ be critical, let $\psi_1(u_1) = \psi_2(u_2) = p$, let $H_i = \operatorname{Hess}(f \circ \psi_i)(u_i)$ and let $S$ be the Jacobian matrix of $\psi_2^{-1} \circ \psi_1$ at $u_1$. Then $S$ is invertible and $H_1 = S^TH_2S$. So $H_1$ is invertible exactly when $H_2$ is, and $n_-(H_1) = n_-(H_2)$. In particular, if $M$ is open in $\mathbb{R}^m$ one may use $H = \operatorname{Hess} f(p)$.
3. (Sign of the determinant) If $p$ is nondegenerate of index $\lambda$, the positive index of inertia of $H$ is $m - \lambda$ and $(-1)^\lambda\det H > 0$.
4. (Second derivative along curves) Let $m \ge 1$, let $p$ be critical and let $\gamma$ be a smooth curve in $M$ through $p$ with $\gamma'(0) = D\psi(u)\xi$. Then $(f \circ \gamma)''(0) = q_H(\xi)$, so this number depends only on $\gamma'(0)$.
5. (Isolation) A nondegenerate critical point $p$ has a neighborhood $M_0$, open in $M$, in which it is the only critical point. If $K \subseteq M$ is compact and all critical points in $K$ are nondegenerate, then $K$ contains only finitely many critical points. In particular a Morse function on a compact manifold has finitely many critical points.
6. (Maxima and minima) Let $p$ be nondegenerate of index $\lambda$.
   - (i) $\lambda = 0$ exactly when $f(p) \le f(x)$ for all $x$ in some $M_0$ that contains $p$ and is open in $M$. Then $M_0$ can be chosen with $f(p) < f(x)$ for $x \ne p$.
   - (ii) $\lambda = m$ exactly when $f(x) \le f(p)$ for all $x$ in some such $M_0$. Then $M_0$ can be chosen with $f(x) < f(p)$ for $x \ne p$.
7. (Transport)
   - (i) For real $c \ne 0$ and $b$, the functions $cf + b$ and $f$ have the same nondegenerate critical points. If the index for $f$ is $\lambda$, the index for $cf + b$ is $\lambda$ if $c > 0$ and $m - \lambda$ if $c < 0$.
   - (ii) Let $h : M' \to M$ be a smooth diffeomorphism of $m$-dimensional manifolds. Then $x$ is a nondegenerate critical point of $f \circ h$ exactly when $h(x)$ is one of $f$, and the indices agree.
   - (iii) If $M_1$ is open in $M$ and $p \in M_1$, then $p$ is a nondegenerate critical point of $f|_{M_1}$ exactly when it is one of $f$, and the indices agree.
:::

## 직관

임계점에서는 함수의 일차 변화가 없으므로 이차 변화를 봅니다. 임계점의 기울기는 $0$인데, 그 점에서 어느 방향으로 떠나도 기울기가 $0$에서 일차로 벗어나는 것이 비퇴화입니다. 헤세 행렬 $H$가 영벡터 아닌 $\xi$를 영벡터로 보내지 않는다는 말입니다. 땅의 높이로 생각하면 봉우리와 움푹한 바닥, 고개가 비퇴화 임계점이고, 평평한 들판의 점은 퇴화 임계점입니다.

지수는 **어느 쪽으로 떠나도 내려가는 부분공간의 가장 큰 차원**입니다. 바닥에서는 내려갈 방향이 없으므로 $0$입니다. 고개에서는 길을 따라가는 직선에서 양쪽으로 모두 내려가지만, 평면 전체로 넓히면 올라가는 방향이 섞이므로 $1$입니다. 봉우리에서는 모든 방향으로 내려가므로 땅의 차원인 $2$입니다. $-f$로 바꾸면 땅을 뒤집은 것이므로 내려가는 방향과 올라가는 방향이 서로 바뀝니다.

임계점이 아닌 점에서는 "헤세 행렬"이라는 말이 매개화마다 다른 것을 가리킵니다. 비탈길을 다른 빠르기로 걸으면 높이의 두 번째 미분이 바뀌는 것과 같습니다. 임계점에서는 일차항이 $0$이어서 빠르기의 변화가 끼어들 자리가 없고, 그래서 (2)와 (4)가 성립합니다.

## 증명

:::idea
매개화를 바꾸는 사상 $\tau$를 넣고 합성함수를 두 번 미분하면 헤세 행렬이 만드는 항과 $\tau$의 이계 편도함수가 만드는 항이 나온다. 뒤의 항에는 $f$의 일계 편도함수가 곱해져 있어 임계점에서 사라진다. 고립은 편도함수들을 성분으로 갖는 사상에 역함수 정리를 쓴 것이다. 그 사상의 야코비 행렬이 바로 헤세 행렬이다.
:::

:::hint
$F_1 = F_2 \circ \tau$를 $u_j$로 한 번, 이어서 $u_i$로 한 번 더 미분하라. $\tau$의 이계 편도함수에는 무엇이 곱해지는가?
:::

:::hint
$F = f \circ \psi$의 임계점은 사상 $(\partial_1F, \dots, \partial_mF)$가 영벡터가 되는 점이다. 이 사상의 야코비 행렬은 무엇인가?
:::

:::proof
$m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화일 때 $F = f \circ \psi$로 쓴다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (5)에 의해 $F$는 매끄럽고, 헤세 행렬의 (2)에 의해 $\operatorname{Hess} F(u)$는 대칭행렬이다.

**(1).** [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (7)을 $x$에서의 값이 $f(x)e_1$인 사상에 쓰면, 모든 $h \in \mathbb{R}^m$에서 $d_pf(D\psi(u)h)$는 $\partial_1F(u)h_1 + \cdots + \partial_mF(u)h_m$이다. 다양체의 접공간의 (2)에 의해 $D\psi(u)h$ 전체는 $T_pM$이므로, $d_pf = 0$인 것은 정확히 모든 $\partial_jF(u)$가 $0$일 때이다.

**(2).** $\tau = \psi_2^{-1} \circ \psi_1$은 국소 매개화, 그래프, 방정식의 (4)에 의해 $u_1$을 품는 열린집합에서 $u_2$를 품는 열린집합으로 가는 매끄러운 미분동형이고 $\tau(u_1) = u_2$이다. 따라서 $S$는 가역이고, $(a, j)$ 성분은 $\partial_j\tau_a(u_1)$이다. $F_1 = f \circ \psi_1$, $F_2 = f \circ \psi_2$라 하면 이 열린집합에서 $F_1 = F_2 \circ \tau$이므로 연쇄법칙에 의해
$$
\partial_jF_1(w) = \sum_{a=1}^m \partial_aF_2(\tau(w))\,\partial_j\tau_a(w)
$$
이다. $w = u_1$에서 $i$번째 변수로 한 번 더 미분하면
$$
\begin{aligned}
&\partial_i\partial_jF_1(u_1) \\
&= \sum_{a=1}^m\sum_{b=1}^m \partial_b\partial_aF_2(u_2) \\
&\qquad \cdot \partial_i\tau_b(u_1)\,\partial_j\tau_a(u_1) \\
&\quad + \sum_{a=1}^m \partial_aF_2(u_2)\,\partial_i\partial_j\tau_a(u_1)
\end{aligned}
$$
이다. $p$가 임계점이므로 (1)에 의해 마지막 줄은 $0$이다. 남은 줄은 $S^TH_2S$의 $(j, i)$ 성분이고 왼쪽은 $H_1$의 $(j, i)$ 성분이다. 따라서 $H_1 = S^TH_2S$이고 $S$가 가역이므로 $H_2 = (S^{-1})^TH_1S^{-1}$이다. 가역인 행렬의 곱은 가역이므로 $H_1$이 가역인 것과 $H_2$가 가역인 것은 같다. $n_-(H_1) = n_-(H_2)$는 실베스터 관성 법칙의 (3)이다. $M$이 $\mathbb{R}^m$의 열린집합이면 $M$의 항등사상이 국소 매개화이다.

**(3).** 실베스터 관성 법칙의 (4)에 의해 직교행렬 $Q$와 대각행렬 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_m)$이 있어 $H = QDQ^T$이고, $\lambda = n_-(H)$는 $\lambda_k < 0$인 $k$의 개수이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (6)에 의해 $\det H = \lambda_1 \cdots \lambda_m$이고, $H$가 가역이므로 이것은 $0$이 아니다([[determinant-and-invertibility|행렬식과 가역성]]의 (1)). 따라서 $0$인 $\lambda_k$는 없고, $\lambda_k > 0$인 $k$는 $m - \lambda$개이며, $\det H$의 부호는 음수를 $\lambda$개 곱한 부호 $(-1)^\lambda$이다.

**(4).** $\psi(U)$는 $M$에서 열린집합이고 $\gamma$는 연속이므로, $0$에 가까운 $t$에서 $\gamma(t) \in \psi(U)$이다. 이런 $t$에서 $c(t) = \psi^{-1}(\gamma(t))$로 두면 국소 매개화, 그래프, 방정식의 (3)에 의해 $c$는 매끄럽고 $c(0) = u$이다. $\gamma = \psi \circ c$를 미분하면 $D\psi(u)c'(0) = \gamma'(0) = D\psi(u)\xi$이고 $D\psi(u)$가 단사이므로 $c'(0) = \xi$이다. $f \circ \gamma = F \circ c$를 두 번 미분하면
$$
\begin{aligned}
&(f \circ \gamma)''(0) \\
&= \sum_{a=1}^m\sum_{b=1}^m \partial_b\partial_aF(u)\,\xi_a\xi_b \\
&\quad + \sum_{a=1}^m \partial_aF(u)\,c_a''(0)
\end{aligned}
$$
이고, (1)에 의해 마지막 줄은 $0$이며 앞줄은 $q_H(\xi)$이다.

**(5).** $m = 0$이면 $W \cap M = \{p\}$인 열린집합 $W$가 있으므로 $M_0 = \{p\}$로 둔다. $m \ge 1$이라 하고 $\psi$, $u$, $H$를 정의와 같이 잡는다. $w \in U$에서의 값이 $(\partial_1F(w), \dots, \partial_mF(w))$인 사상 $g : U \to \mathbb{R}^m$은 매끄럽고, 그 야코비 행렬의 $(a, b)$ 성분은 $\partial_b\partial_aF$이므로 $u$에서 $H$이다. $H$가 가역이므로 부분집합 위의 매끄러운 사상의 (1)의 (iii)에 의해 $u$를 품는 열린집합 $V \subseteq U$가 있어 $g$는 $V$에서 단사이다. $g(u) = 0_{\mathbb{R}^m}$이므로 $V$에서 $g$가 영벡터인 점은 $u$뿐이고, (1)에 의해 $M_0 = \psi(V)$에 있는 임계점은 $p$뿐이다.

$K$가 둘째 주장과 같다고 하자. $M$에서 열린집합이고 $f$의 임계점을 많아야 하나 갖는 집합 전체의 집합족은 $K$를 덮는다. $x \in K$가 임계점이면 비퇴화이므로 앞 문단의 집합이 $x$를 품고, 임계점이 아니면 정칙점과 정칙값의 (1)에 의해 임계점이 아닌 점 전체의 집합이 $x$를 품고 $M$에서 열려 있기 때문이다. 콤팩트 공간의 (3)에 의해 이 가운데 유한 개가 $K$를 덮고, 그 각각에 임계점은 많아야 하나이므로 $K$의 임계점은 유한 개이다. $M$이 콤팩트이면 $K = M$으로 둔다.

**(7).** $m = 0$이면 모든 점이 지수 $0$인 비퇴화 임계점이고 $m - 0 = 0$이므로 세 주장이 모두 성립한다. $m \ge 1$이라 하자. (i) $(cf + b) \circ \psi = cF + b$의 편도함수는 $F$의 것의 $c$배이므로 임계점은 같고, 헤세 행렬은 $cH$이다. $cH$가 가역인 것은 $H$가 가역인 것과 같고, (3)의 증명의 $Q$로 $cH = Q(cD)Q^T$이므로 $n_-(cH)$는 $c\lambda_k < 0$인 $k$의 개수이다. (ii) $\psi'$이 $M'$의 국소 매개화이고 $\psi'(u) = x$이면, 국소 매개화, 그래프, 방정식의 (3)에 의해 $h \circ \psi'$은 $M$의 국소 매개화이고 $u$에서의 값은 $h(x)$이다. $(f \circ h) \circ \psi' = f \circ (h \circ \psi')$이므로 두 점의 판정에 쓰는 함수가 같다. (iii) $M_1$의 국소 매개화는 $M$의 국소 매개화이기도 하므로 같은 함수로 판정한다.

**(6).** $m = 0$이면 $\lambda = 0 = m$이고 $M_0 = \{p\}$로 두면 두 조건이 모두 성립한다. $m \ge 1$이라 하자. $\lambda = 0$이면 (3)에 의해 $n_+(H) = m$이고, 실베스터 관성 법칙의 (5)의 (i)에 의해 $H$는 양의 정부호이다. [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (4)의 (i)에 의해 $F$는 $u$에서 엄격한 극소이므로, $w \ne u$인 모든 $w \in V$에서 $F(u) < F(w)$인 열린집합 $V \subseteq U$가 $u$를 품고, $M_0 = \psi(V)$가 바라는 집합이다. 거꾸로 (i)의 $M_0$가 있으면 $F$는 $u$에서 극소이므로 같은 판정법의 (3)에 의해 $H$는 양의 준정부호이고, 관성 법칙의 (5)의 (ii)에 의해 $\lambda = n_-(H) = 0$이다. (ii)는 (7)의 (i)에 의해 지수가 $m - \lambda$인 $-f$에 (i)을 쓴 것이다.
:::

## 예시와 반례

:::example[원 위의 두 좌표의 곱]
$f : \mathbb{S}^1 \to \mathbb{R}$, $f(x) = x_1x_2$를 봅니다. 원의 점은 $\psi(te_1) = (\cos t, \sin t)$를 짧은 열린구간으로 제한한 국소 매개화로 읽을 수 있고, $f(\psi(te_1)) = \frac{1}{2}\sin 2t$입니다. 도함수 $\cos 2t$가 $0$인 점은 $t = \frac{1}{4}\pi, \frac{3}{4}\pi, \frac{5}{4}\pi, \frac{7}{4}\pi$의 네 곳이고, 이계도함수 $-2\sin 2t$의 값은 차례로 $-2$, $2$, $-2$, $2$입니다. 따라서 $f$는 모스 함수이고 네 임계점의 지수는 차례로 $1$, $0$, $1$, $0$입니다. 지수가 $1$인 두 점에서 최댓값 $\frac{1}{2}$, 지수가 $0$인 두 점에서 최솟값 $-\frac{1}{2}$을 가집니다.
:::

:::example[평면 위의 임계점 둘]
$f : \mathbb{R}^2 \to \mathbb{R}$, $f(x) = x_1^2 + x_2^3 - 3x_2$에서 $\partial_1f(x) = 2x_1$, $\partial_2f(x) = 3x_2^2 - 3$이므로 임계점은 $(0, 1)$과 $(0, -1)$입니다. 헤세 행렬은 각각 $\operatorname{diag}(2, 6)$과 $\operatorname{diag}(2, -6)$이므로 둘 다 비퇴화이고 지수는 $0$과 $1$입니다. $(0, -1)$에서는 $x_1$ 방향으로 올라가고 $x_2$ 방향으로 내려갑니다. $f$는 모스 함수이지만 $x_1 = 0$에서 $x_2^3 - 3x_2$가 위로도 아래로도 유계가 아니므로 최댓값도 최솟값도 없습니다.
:::

:::counterexample[임계점이 아니면 헤세 행렬이 매개화에 따라 달라질 수 있다]
$f : \mathbb{R}^1 \to \mathbb{R}$, $f(te_1) = t$는 임계점이 없습니다. 항등사상으로 읽으면 이계도함수는 $0$입니다. $\lvert s \rvert < \frac{1}{2}$에서 $\psi(se_1) = (s + s^2)e_1$은 도함수 $1 + 2s$가 양수이므로 국소 매개화이고, 이것으로 읽은 함수 $s + s^2$의 $0$에서의 이계도함수는 $2$입니다. 헤세 행렬이 가역인지조차 매개화에 따라 달라지므로, 비퇴화라는 말은 임계점에만 씁니다.
:::

:::counterexample[퇴화 임계점은 고립되어 있을 수도, 아닐 수도 있다]
$\mathbb{R}^2$ 위의 $f(x) = x_1^2$의 임계점은 $x_1 = 0$인 직선 전체이고, 헤세 행렬은 모두 $\operatorname{diag}(2, 0)$이므로 모두 퇴화입니다. 한편 $\mathbb{R}^1$ 위의 $f(te_1) = t^4$의 임계점은 $0$ 하나뿐이고 엄격한 극소이지만 이계도함수가 $0$이므로 퇴화입니다. (5)의 역은 성립하지 않고, 퇴화 임계점에서는 헤세 행렬만으로 극소인지 알 수 없습니다.
:::

## 확인 질문

:::check[상수함수는 언제 모스 함수인가?]
$m \ge 1$이고 $M \ne \emptyset$이면 모든 점이 임계점이고 헤세 행렬이 영행렬이므로 모스 함수가 아닙니다. $m = 0$이면 정의에 의해, $M = \emptyset$이면 임계점이 없으므로 모스 함수입니다.
:::

:::check[$m \ge 1$이고 $M$이 공집합이 아닌 콤팩트 다양체이면, $M$ 위의 모스 함수의 임계점은 적어도 몇 개인가?]
적어도 둘입니다. $f$는 최댓값과 최솟값을 가지고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)), 그 점에서는 $d_pf = 0$입니다. (6)에 의해 최댓값을 갖는 임계점의 지수는 $m$이고 최솟값을 갖는 임계점의 지수는 $0$입니다. $m \ne 0$이므로 두 점은 다릅니다.
:::
