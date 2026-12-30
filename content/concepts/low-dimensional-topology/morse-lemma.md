---
title: 모스 보조정리
title_en: "The Morse Lemma"
aliases: ["모스 보조정리", "모스 좌표", "Morse lemma", "Morse coordinates"]
kind: theorem
field: low-dimensional-topology
msc: ["57R70", "58K05"]
level: undergrad
summary: "비퇴화 임계점의 근방에서는 국소 매개화를 잘 골라 함수를 상수에 좌표의 제곱들을 더하고 뺀 식으로 만들 수 있고, 빼는 제곱의 개수가 모스 지수이다. 거꾸로 이런 식이 되는 임계점은 비퇴화이다. 따라서 비퇴화 임계점 근방의 모양은 차원과 지수로 정해진다."
requires: [nondegenerate-critical-point, smooth-division-lemma, smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, star-shaped-open-set-in-rn, hessian-matrix, quadratic-form, sylvester-law-of-inertia, self-adjoint-map, orthogonal-matrix, invertible-matrix, diagonalizable, matrix-product, transpose, eigenvalues-of-triangular-matrix, jacobian-matrix, partial-derivative, open-ball, finite-sum-of-reals, subspace-topology]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Theorem 1.13, p. 34; p. 33"
    checked: original
    note: "출처는 유클리드 공간의 열린집합에서 0 이 비퇴화 임계점인 함수로 진술한다. 이 항목의 (1)은 이것을 다양체의 국소 매개화로 적은 것이다. 출처의 증명은 f(x) = xᵗG(x)x 로 쓰고, 정규직교 기저를 만드는 알고리즘을 G(x) 에 써서 P(x)ᵗG(x)P(x) 가 상수인 매끄러운 P 를 얻은 뒤 ψ(x) = P(x)⁻¹x 에 역함수 정리를 쓴다. 이 항목은 출처의 P(x)⁻¹ 에 해당하는 위삼각행렬을 완전제곱으로 직접 만들고, 이 부분을 (4)로 진술한다. (2)와 (3)은 Lemma 1.12(p. 33)와 (1)에서 나온다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Lemma 2.1.2, p. 17"
    checked: original
    note: "같은 정리의 진술이 있고 증명은 적혀 있지 않다. 출처는 더하는 제곱을 앞에, 빼는 제곱을 뒤에 쓴다. 출처는 이 정리를 비퇴화 임계점이 꼭대기, 바닥, 안장 가운데 하나에 해당한다는 말로 풀고, 직관의 마지막 문단이 같은 내용이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 함수와 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 비퇴화 임계점과 모스 지수는 [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]]의 것이다. $\operatorname{diag}$는 [[diagonalizable|대각화 가능]], 위삼각행렬은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 것이고, $B(0_{\mathbb{R}^m}, r)$는 [[open-ball|열린 공]]이다. $N$, $N'$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이고 $f : M \to \mathbb{R}$는 매끄럽다. $M$에는 [[subspace-topology|부분공간위상]]을 준다. $0 \le \lambda \le m$인 정수 $\lambda$와 $y \in \mathbb{R}^m$에 대하여
$$
\begin{aligned}
Q_\lambda(y) = &-y_1^2 - \cdots - y_\lambda^2 \\
&+ y_{\lambda+1}^2 + \cdots + y_m^2
\end{aligned}
$$
으로 쓴다. $\lambda = 0$이면 빼는 항이 없고 $\lambda = m$이면 더하는 항이 없다.

1. (모스 보조정리) $p$가 $f$의 비퇴화 임계점이고 그 지수가 $\lambda$이며 $M_1$이 $p$를 품고 $M$에서 열린집합이라 하자. 그러면 양수 $r$과 $M$의 $m$차원 국소 매개화 $\psi : B(0_{\mathbb{R}^m}, r) \to \mathbb{R}^N$이 있어 $\psi(0_{\mathbb{R}^m}) = p$이고 상은 $M_1$에 포함되며, 모든 $y \in B(0_{\mathbb{R}^m}, r)$에서
   $$
   f(\psi(y)) = f(p) + Q_\lambda(y)
   $$
   이다.
2. (역) $U \subseteq \mathbb{R}^m$이 $0_{\mathbb{R}^m}$을 품는 열린집합이고 $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이며, $0 \le \mu \le m$인 정수 $\mu$와 실수 $c$가 있어 모든 $y \in U$에서 $f(\psi(y)) = c + Q_\mu(y)$라 하자. 그러면 $\psi(0_{\mathbb{R}^m})$은 $f$의 비퇴화 임계점이고 그 지수는 $\mu$이며 $c = f(\psi(0_{\mathbb{R}^m}))$이다.
3. (차원과 지수가 모양을 정한다) $M' \subseteq \mathbb{R}^{N'}$이 $m$차원 다양체이고 $f' : M' \to \mathbb{R}$가 매끄러우며, $p$가 $f$의, $p'$이 $f'$의 비퇴화 임계점이라 하자. 두 지수가 같은 것은 정확히, $p$를 품고 $M$에서 열린집합인 $M_0$와 $p'$을 품고 $M'$에서 열린집합인 $M'_0$와 $h(p) = p'$인 매끄러운 미분동형 $h : M_0 \to M'_0$이 있어 모든 $x \in M_0$에서
   $$
   f'(h(x)) - f'(p') = f(x) - f(p)
   $$
   일 때이다.
4. (대칭행렬을 매끄럽게 분해하기) $n$이 자연수, $O \subseteq \mathbb{R}^n$이 열린집합, $x_0 \in O$라 하자. $\varepsilon_1, \dots, \varepsilon_m$이 각각 $1$이거나 $-1$이고 $J = \operatorname{diag}(\varepsilon_1, \dots, \varepsilon_m)$이라 하자. $x \in O$마다 $m \times m$ 대칭행렬 $G(x)$가 있어 모든 성분이 $x$의 매끄러운 함수이고 $G(x_0) = J$이면, $x_0$을 품는 열린집합 $O_1 \subseteq O$와 $x \in O_1$마다 $m \times m$ 위삼각행렬 $P(x)$가 있어 모든 성분이 $x$의 매끄러운 함수이고 $P(x_0) = I_m$이며, 모든 $x \in O_1$에서
   $$
   G(x) = P(x)^TJP(x)
   $$
   이다.
:::

:::english
Let $m \ge 1$, let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold and let $f : M \to \mathbb{R}$ be smooth. For an integer $0 \le \lambda \le m$ and $y \in \mathbb{R}^m$ put $Q_\lambda(y) = -y_1^2 - \cdots - y_\lambda^2 + y_{\lambda+1}^2 + \cdots + y_m^2$.

1. (**Morse lemma**) Let $p$ be a nondegenerate critical point of $f$ of index $\lambda$, and let $M_1$ be open in $M$ with $p \in M_1$. Then there are $r > 0$ and a local parametrization $\psi : B(0, r) \to \mathbb{R}^N$ of $M$ with $\psi(0) = p$ and image contained in $M_1$ such that $f(\psi(y)) = f(p) + Q_\lambda(y)$ for all $y \in B(0, r)$.
2. (Converse) Let $U \subseteq \mathbb{R}^m$ be open with $0 \in U$ and let $\psi : U \to \mathbb{R}^N$ be a local parametrization of $M$ such that $f(\psi(y)) = c + Q_\mu(y)$ for all $y \in U$, where $c$ is a real number and $0 \le \mu \le m$. Then $\psi(0)$ is a nondegenerate critical point of $f$ of index $\mu$ and $c = f(\psi(0))$.
3. (Dimension and index determine the shape) Let $M' \subseteq \mathbb{R}^{N'}$ be an $m$-dimensional manifold, let $f' : M' \to \mathbb{R}$ be smooth, and let $p$ and $p'$ be nondegenerate critical points of $f$ and $f'$. The indices are equal exactly when there are $M_0$ open in $M$ with $p \in M_0$, $M'_0$ open in $M'$ with $p' \in M'_0$, and a smooth diffeomorphism $h : M_0 \to M'_0$ with $h(p) = p'$ and $f'(h(x)) - f'(p') = f(x) - f(p)$ for all $x \in M_0$.
4. (Smooth factorization of symmetric matrices) Let $O \subseteq \mathbb{R}^n$ be open, $x_0 \in O$, and $J = \operatorname{diag}(\varepsilon_1, \dots, \varepsilon_m)$ with each $\varepsilon_i$ equal to $1$ or $-1$. For $x \in O$ let $G(x)$ be a symmetric $m \times m$ matrix whose entries are smooth in $x$, with $G(x_0) = J$. Then there are an open $O_1 \subseteq O$ with $x_0 \in O_1$ and upper triangular $m \times m$ matrices $P(x)$ for $x \in O_1$, with entries smooth in $x$, such that $P(x_0) = I_m$ and $G(x) = P(x)^TJP(x)$ for all $x \in O_1$.
:::

## 직관

임계점에서 함수를 이차식으로 어림하면 헤세 행렬이 정하는 식이 나옵니다. 그런데 삼차 이상의 항은 어림에서 버린 것이지 없어진 것이 아닙니다. 모스 보조정리는 비퇴화 임계점에서는 버릴 것이 아예 없다고 말합니다. 좌표를 조금 구부리면 고차항이 모두 제곱 속으로 들어가, 함수가 **정확히** 제곱의 합과 차가 됩니다.

한 변수에서는 쉽게 보입니다. $f(t) = t^2 + t^3$이면 $f(t) = t^2(1 + t)$이므로 $y = t\sqrt{1 + t}$로 두면 $f = y^2$입니다. $0$ 근방에서 $1 + t$가 양수여서 제곱근이 매끄럽고, $y$의 $t = 0$에서의 도함수가 $1$이어서 $y$를 새 좌표로 쓸 수 있습니다. 변수가 여럿이면 고등학교에서 하던 완전제곱을 변수마다 차례로 합니다. 다른 점은 계수가 상수가 아니라 $x$의 함수라는 것뿐이고, 계수가 매끄럽게 변하므로 만든 좌표도 매끄럽습니다.

그래서 비퇴화 임계점의 근방에는 모양이 몇 가지밖에 없습니다. 차원이 $m$이면 지수 $0, 1, \dots, m$에 하나씩, 모두 $m + 1$가지입니다. 곡면이면 그릇, 안장, 뒤집은 그릇입니다.

## 증명

:::idea
[[smooth-division-lemma|매끄러운 함수의 나눗셈]]으로 함수를 $f(p) + q_{A(x)}(x)$로 쓴다. 매개변수를 선형으로 바꾸어 $A(0)$이 대각성분이 $1$과 $-1$인 $J$가 되게 하고, 계수가 변하는 이차식을 (4)로 완전제곱해 $q_{A(x)}(x) = q_J(P(x)x)$로 만든다. $y = P(x)x$가 새 좌표이고, 좌표로 쓸 수 있다는 것은 역함수 정리가 보장한다.
:::

:::hint
$J$의 첫째 대각성분이 $\varepsilon_1$이면 $x_0$에 가까운 $x$에서 $\varepsilon_1g_{11}(x)$는 양수이다. $q_{G(x)}(z)$에서 $z_1$이 들어간 항을 모두 하나의 제곱으로 묶으면, 남는 식에는 $z_1$이 없다. 남은 식의 계수는 $x_0$에서 무엇인가?
:::

:::hint
$x$에서의 값이 $P(x)x$인 사상을 $0$에서 미분할 때 $P$를 미분한 항에는 무엇이 곱해지는가?
:::

:::proof
**(4).** $m$에 대한 귀납법을 쓴다. $G(x)$와 $P(x)$의 $(i, k)$ 성분을 $g_{ik}(x)$, $p_{ik}(x)$로 쓴다. $\varepsilon_1g_{11}$은 연속이고 $x_0$에서 $1$이므로, $x_0$을 품는 열린집합 $O' \subseteq O$가 있어 $O'$에서 $\varepsilon_1g_{11} > 0$이다. $O'$에서
$$
p_{11} = \sqrt{\varepsilon_1g_{11}}, \quad p_{1k} = \frac{\varepsilon_1g_{1k}}{p_{11}} \ (k \ge 2)
$$
로 둔다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4)와 (8)에 의해 이 함수들은 매끄럽고, $G(x_0) = J$이므로 $x_0$에서 $p_{11} = 1$, $p_{1k} = 0$이다. $m = 1$이면 $\varepsilon_1p_{11}^2 = g_{11}$이므로 끝난다.

$m \ge 2$이고 $m - 1$에서 참이라 하자. $2 \le i, k \le m$에 대하여
$$
g'_{ik} = g_{ik} - \varepsilon_1p_{1i}p_{1k}
$$
로 두면 이것은 $O'$에서 매끄럽고 $g'_{ik} = g'_{ki}$이며, $x_0$에서의 값은 $\operatorname{diag}(\varepsilon_2, \dots, \varepsilon_m)$의 성분이다. 귀납 가정에 의해 $x_0$을 품는 열린집합 $O_1 \subseteq O'$과, $O_1$에서 매끄러운 성분 $p_{ik}$($2 \le i, k \le m$)를 갖는 위삼각행렬이 있어 $x_0$에서 단위행렬이고 $g'_{ik} = \varepsilon_2p_{2i}p_{2k} + \cdots + \varepsilon_mp_{mi}p_{mk}$이다. $i \ge 2$이면 $p_{i1} = 0$으로 두어 $m \times m$ 행렬 $P$를 얻는다. $P$는 위삼각행렬이고 성분이 매끄러우며 $P(x_0) = I_m$이다. $P^TJP$의 $(i, k)$ 성분은 $\varepsilon_1p_{1i}p_{1k} + \cdots + \varepsilon_mp_{mi}p_{mk}$이다. $i, k \ge 2$이면 이것은 $\varepsilon_1p_{1i}p_{1k} + g'_{ik} = g_{ik}$이다. $i = 1$이고 $k \ge 2$이면 $\varepsilon_1p_{11}p_{1k} = \varepsilon_1^2g_{1k} = g_{1k}$이고, $i = k = 1$이면 $\varepsilon_1p_{11}^2 = g_{11}$이다. 두 행렬이 모두 대칭이므로 $G = P^TJP$이다.

**(1).** $0$은 $0_{\mathbb{R}^m}$을 뜻한다. $M_1 = O \cap M$인 열린집합 $O \subseteq \mathbb{R}^N$을 잡으면 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)에 의해 $\psi_0(0) = p$이고 상이 $M_1$에 포함되는 국소 매개화 $\psi_0 : B(0, 1) \to \mathbb{R}^N$이 있다. $H = \operatorname{Hess}(f \circ \psi_0)(0)$이라 하자.

*선형 바꿈.* [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 (4)에 의해 직교행렬 $R$이 있어 $R^THR = \operatorname{diag}(d_1, \dots, d_m)$이고, $d_k < 0$인 $k$의 개수는 $\lambda$이다. $H$가 가역이므로 $d_k$는 모두 $0$이 아니다. $R$의 열의 순서를 바꾸어도 직교행렬이므로 $k \le \lambda$이면 $d_k < 0$이고 $k > \lambda$이면 $d_k > 0$이라 해도 된다. $k$번째 열이 $R$의 $k$번째 열의 $\sqrt{2/\lvert d_k \rvert}$배인 행렬을 $S$라 하면 $S$는 가역이고 $S^THS$는 $k$번째 대각성분이 $2d_k/\lvert d_k \rvert$인 대각행렬이다. 곧 $\varepsilon_k$를 $k \le \lambda$일 때 $-1$, $k > \lambda$일 때 $1$이라 하고 $J = \operatorname{diag}(\varepsilon_1, \dots, \varepsilon_m)$이라 하면 $S^THS = 2J$이고 $q_J = Q_\lambda$이다.

$B(0, s) \subseteq \{x \in \mathbb{R}^m : Sx \in B(0, 1)\}$인 양수 $s$를 잡고 $\psi_1 : B(0, s) \to \mathbb{R}^N$을 $\psi_1(x) = \psi_0(Sx)$로 정한다. 국소 매개화, 그래프, 방정식의 (3)에 의해 이것도 국소 매개화이고 $\psi_1(0) = p$이다. $F = f \circ \psi_1$이라 하자. $p$가 임계점이므로 비퇴화 임계점과 모스 지수의 (1)에 의해 모든 $\partial_jF(0)$은 $0$이고, 그 (2)에 의해 $\operatorname{Hess} F(0) = S^THS = 2J$이다.

*나누기와 분해.* $B(0, s)$는 $0$에 대해 별 모양이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)) 매끄러운 함수의 나눗셈의 (3)에 의해, 성분이 매끄러운 대칭행렬 $A(x)$가 있어 $A(0) = \frac{1}{2}\operatorname{Hess} F(0) = J$이고 모든 $x \in B(0, s)$에서 $F(x) = f(p) + q_{A(x)}(x)$이다. (4)에 의해 $0$을 품는 열린집합 $O_1 \subseteq B(0, s)$와 매끄러운 $P(x)$가 있어 $P(0) = I_m$이고 $A(x) = P(x)^TJP(x)$이다. $\theta(x) = P(x)x$로 $\theta : O_1 \to \mathbb{R}^m$을 정하면 [[quadratic-form|쌍선형 형식과 이차형식]]의 (5)에 의해
$$
\begin{aligned}
&F(x) = f(p) + q_J(P(x)x) \\
&\quad = f(p) + Q_\lambda(\theta(x))
\end{aligned}
$$
이다.

*새 좌표.* $\theta$는 매끄럽고 $\theta(0) = 0$이다. $\theta_i(x) = p_{i1}(x)x_1 + \cdots + p_{im}(x)x_m$이므로
$$
\begin{aligned}
&\partial_j\theta_i(0) = p_{ij}(0) \\
&\quad + \sum_{k=1}^m \partial_jp_{ik}(0) \cdot 0 = p_{ij}(0)
\end{aligned}
$$
이고, $0$에서의 $\theta$의 야코비 행렬은 $P(0) = I_m$이다. 부분집합 위의 매끄러운 사상의 (1)의 (iii)에 의해 $0$을 품는 열린집합 $V \subseteq O_1$이 있어 $\theta(V)$는 열린집합이고 $\theta : V \to \theta(V)$는 매끄러운 미분동형이다. $0 = \theta(0) \in \theta(V)$이므로 $B(0, r) \subseteq \theta(V)$인 양수 $r$이 있다. $y \in B(0, r)$에서 $\psi(y) = \psi_1(\theta^{-1}(y))$로 두면 국소 매개화, 그래프, 방정식의 (3)에 의해 $\psi$는 $M$의 국소 매개화이고, $\psi(0) = p$이며 상은 $M_1$에 포함되고, $f(\psi(y)) = F(\theta^{-1}(y)) = f(p) + Q_\lambda(y)$이다.

**(2).** $y = 0$을 넣으면 $c = f(\psi(0))$이다. $c + Q_\mu$의 편도함수는 $0$에서 모두 $0$이므로 비퇴화 임계점과 모스 지수의 (1)에 의해 $\psi(0)$은 임계점이다. $0$에서의 헤세 행렬은 $-2$가 $\mu$개, $2$가 $m - \mu$개인 대각행렬이므로 가역이고, 실베스터 관성 법칙의 (2)에 의해 음의 관성지수는 $\mu$이다.

**(3).** 두 지수가 $\lambda$로 같다고 하자. (1)의 국소 매개화를 $f$와 $p$, $f'$과 $p'$에 대하여 각각 잡고 더 작은 공으로 함께 제한해 $\psi, \psi'$이 같은 공 $B(0, r)$에서 정의되었다고 하자. $M_0 = \psi(B(0, r))$, $M'_0 = \psi'(B(0, r))$, $h = \psi' \circ \psi^{-1}$로 두면 $h$는 매끄러운 미분동형이고 $h(p) = p'$이다. $x = \psi(y)$이면 $f'(h(x)) - f'(p') = Q_\lambda(y) = f(x) - f(p)$이다. 거꾸로 그런 $h$가 있다고 하자. $f|_{M_0}$는 $(f'|_{M'_0}) \circ h$에 상수를 더한 것이므로, 비퇴화 임계점과 모스 지수의 (7)에 의해 $p$에서의 $f$의 지수와 $p' = h(p)$에서의 $f'$의 지수는 같다.
:::

## 예시와 반례

:::example[코사인을 제곱으로]
$f : \mathbb{R}^1 \to \mathbb{R}$, $f(te_1) = \cos t$는 $t = 0$에서 이계도함수가 $-1$이므로 지수가 $1$인 비퇴화 임계점을 갖습니다. $\cos t = 1 - 2\sin^2\frac{t}{2}$이므로 $y = \sqrt{2}\sin\frac{t}{2}$로 두면 $\cos t = 1 - y^2$입니다. $\lvert t \rvert < \pi$에서 $y$의 도함수 $\frac{1}{\sqrt{2}}\cos\frac{t}{2}$는 양수이므로 $y$는 이 구간에서 좌표로 쓸 수 있습니다. 테일러 다항식 $1 - \frac{1}{2}t^2$은 어림이지만 $1 - y^2$은 등식입니다.
:::

:::example[삼차항이 있는 안장]
$\mathbb{R}^2$ 위의 $f(x) = x_1^2 + x_1^2x_2 - x_2^2$은 원점에서 일계 편도함수가 $0$이고 헤세 행렬이 $\operatorname{diag}(2, -2)$이므로 원점은 지수가 $1$인 비퇴화 임계점입니다. $x_2 > -1$에서 $f(x) = (1 + x_2)x_1^2 - x_2^2$이므로
$$
y_1 = x_2, \quad y_2 = x_1\sqrt{1 + x_2}
$$
로 두면 $f = -y_1^2 + y_2^2$입니다. 거꾸로 $x_2 = y_1$이고 $x_1$은 $y_2$를 $\sqrt{1 + y_1}$로 나눈 값이므로, 이것은 $x_2 > -1$인 반평면에서 $y_1 > -1$인 반평면으로 가는 매끄러운 미분동형입니다.
:::

:::counterexample[퇴화 임계점에서는 이런 좌표가 없다]
$f(te_1) = t^4$은 $0$에서 엄격한 극소이고 그래프도 그릇 모양입니다. 그러나 $0$은 퇴화 임계점이므로 (2)에 의해 어떤 국소 매개화로도 $y^2$이나 $-y^2$이 되지 않습니다. $y = t\lvert t \rvert$로 두면 $t^4 = y^2$이고 $t$에서 $y$로 가는 함수는 $\mathbb{R}$에서 $\mathbb{R}$로 가는 위상동형사상이지만, 그 역함수가 $y = 0$에서 미분가능하지 않으므로 매끄러운 미분동형이 아닙니다. 연속인 좌표만 요구했다면 지수가 $0$인 비퇴화 임계점과 구별되지 않았을 것입니다.
:::

## 확인 질문

:::check[(1)의 국소 매개화는 하나로 정해지는가?]
그렇지 않습니다. $\lambda = 0$이면 매개변수를 직교행렬로 돌려도 제곱의 합은 그대로입니다. $m = 2$, $\lambda = 1$이면
$$
y_1 = \tfrac{5}{4}z_1 + \tfrac{3}{4}z_2, \quad y_2 = \tfrac{3}{4}z_1 + \tfrac{5}{4}z_2
$$
로 바꾸어도 $-y_1^2 + y_2^2 = -z_1^2 + z_2^2$입니다. $m = 1$이어도 $y$를 $-y$로 바꿀 수 있습니다. 정해지는 것은 지수입니다.
:::

:::check[$m = 2$일 때 비퇴화 임계점 $p$의 근방에서 $f(x) = f(p)$인 점의 집합은 어떤 모양인가?]
(1)의 좌표로 $Q_\lambda(y) = 0$인 점입니다. 지수가 $0$이나 $2$이면 $y_1^2 + y_2^2 = 0$이므로 $p$ 하나뿐입니다. 지수가 $1$이면 $y_1^2 = y_2^2$이므로 두 직선 $y_1 = y_2$와 $y_1 = -y_2$이고, $M$에서는 $p$에서 만나는 두 매끄러운 곡선입니다.
:::
