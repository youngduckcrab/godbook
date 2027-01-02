---
title: 구면과 원환면의 드람 코호몰로지
title_en: "De Rham Cohomology of Spheres and Tori"
aliases: ["구면의 드람 코호몰로지", "원환면의 드람 코호몰로지", "원과의 곱의 드람 코호몰로지", "원의 각 형식", "점을 뺀 유클리드 공간의 드람 코호몰로지", "de Rham cohomology of the torus", "de Rham cohomology of a product with a circle"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55N30"]
level: grad
summary: "마이어–비토리스 완전열로 구면의 드람 코호몰로지를 구하고, 다양체에 원을 곱할 때의 공식을 증명한다. 그것으로 원 여러 개를 곱한 원환면의 기저를 각 형식의 쐐기곱으로 적고, 유클리드 공간에서 유한 개의 점을 뺀 공간도 계산한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, differential-form-on-a-manifold, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, angle-form-is-not-exact, rank-nullity-theorem, binomial-coefficient]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 6절 Using Mayer-Vietoris, p.44–46; 1절, p.34"
    checked: original
    note: "원과 구면을 아래쪽과 위쪽의 두 열린집합으로 나누어 계산하는 길이 (1)과 (2)에 해당한다. 출처는 구면에서 한 점을 뺀 것 대신 적도를 조금 넘는 두 모자를 쓴다. 원의 1차 코호몰로지를 연결 준동형의 상으로 얻는 것은 p.45이고 적분으로 보는 것은 p.34이며, (2)의 (ii), (iii)과 이어진다. 예시 '두 원의 곱'은 p.46의 Exercise 10과 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "Homological algebra and Mayer-Vietoris theorem, dg.tex:2697–2740"
    checked: original
    note: "원을 두 호로 나누어 마이어–비토리스 완전열로 계산한 예이다."
  - ref: seri-analysis-on-manifolds
    loc: "Poincaré lemma, 9-cohomology.tex:283–302"
    checked: original
    note: "구면의 코호몰로지의 답을 292–297행에 적고 계산은 299행의 연습문제로 남긴 곳이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H^k$, 류의 제한과 곱은 [[de-rham-cohomology|드람 코호몰로지]], 매끄러운 호모토피 동치는 [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]], 사상 $r$, $s$, $\delta$는 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]의 것이다. 구면 $\mathbb{S}^n$의 구조는 [[abstract-smooth-manifold|매끄러운 다양체]]의 (6)의 (iii)의 것이다.

**두 조각과 적도.** $n \ge 1$이고 $e_{n+1}$이 마지막 좌표가 $1$인 단위벡터일 때
$$
\begin{aligned}
U &= \mathbb{S}^n - \{e_{n+1}\}, \\
V &= \mathbb{S}^n - \{-e_{n+1}\}
\end{aligned}
$$
라 하고 $W = U \cap V$로 둔다. $j : \mathbb{S}^{n-1} \to W$를 $j(y) = (y, 0)$으로 정한다. 연결 준동형 $\delta$는 순서쌍 $(U, V)$의 것이다.

**원의 각 형식.** $\vartheta$가 $\mathbb{R}^2 - \{0\}$ 위의 [[angle-form-is-not-exact|각 형식]]일 때, 그것을 $\mathbb{S}^1$의 포함사상으로 당긴 것을 $\lambda \in \Omega^1(\mathbb{S}^1)$로 쓴다. 원 $n$개의 곱 $(\mathbb{S}^1)^n$을 $n$차원 원환면이라 한다. $(\mathbb{S}^1)^n$의 $i$번째 성분으로의 사영으로 $\lambda$를 당긴 것을 $\lambda_i$로 쓰고, $I = \{i_1 < \dots < i_k\} \subseteq \{1, \dots, n\}$이면 $\lambda_I = \lambda_{i_1} \wedge \dots \wedge \lambda_{i_k}$, $\lambda_\emptyset = 1$이라 한다.

다음이 성립한다.

1. (구면) $n \ge 1$이면 $H^k(\mathbb{S}^n)$은 $k = 0$과 $k = n$에서 $1$차원이고 나머지 $k$에서 $\{0\}$이다. $H^0(\mathbb{S}^0)$은 $2$차원이고 $k \ne 0$이면 $H^k(\mathbb{S}^0) = \{0\}$이다. 따라서 $0 < k < n$이면 $\mathbb{S}^n$ 위의 닫힌 $k$-형식은 모두 완전 형식이다.
2. (적도에서 구면으로) $n \ge 1$이라 하자. $j$는 매끄러운 호모토피 동치이고 $k \ge 1$이면 $H^k(U) = H^k(V) = \{0\}$이다.
   - (i) $n \ge 2$이고 $k \ge 1$이면 $\delta \circ (j^*)^{-1} : H^k(\mathbb{S}^{n-1}) \to H^{k+1}(\mathbb{S}^n)$은 동형사상이다.
   - (ii) $n = 1$이면 $W$의 연결 성분은 $W_+ = \{z \in W : z_1 > 0\}$과 $W_- = \{z \in W : z_1 < 0\}$이다. $W_+$에서 $1$이고 $W_-$에서 $0$인 함수의 류를 $c_+ \in H^0(W)$라 하면 $\delta c_+$는 $H^1(\mathbb{S}^1)$의 기저이다.
   - (iii) $[\lambda]$는 $H^1(\mathbb{S}^1)$의 기저이다.
3. (원과의 곱) $M$이 다양체이고 $\pi : M \times \mathbb{S}^1 \to M$, $\operatorname{pr} : M \times \mathbb{S}^1 \to \mathbb{S}^1$이 사영이면 모든 $k$에서
   $$
   \begin{aligned}
   &H^k(M) \oplus H^{k-1}(M) \\
   &\qquad \to H^k(M \times \mathbb{S}^1), \\
   &(a, b) \to \pi^*a + \pi^*b \wedge \operatorname{pr}^*[\lambda]
   \end{aligned}
   $$
   는 동형사상이다.
4. (원환면) $n \ge 1$이면 원소가 $k$개인 $I \subseteq \{1, \dots, n\}$에 대한 $[\lambda_I]$들은 $H^k((\mathbb{S}^1)^n)$의 기저이다. 특히 $\dim H^k((\mathbb{S}^1)^n) = C(n, k)$이고, 이것은 [[binomial-coefficient|이항계수]]이다.
5. (점을 뺀 유클리드 공간) $n \ge 1$, $r \ge 0$이고 $p_1, \dots, p_r$가 $\mathbb{R}^{n+1}$의 서로 다른 점이며 $O = \mathbb{R}^{n+1} - \{p_1, \dots, p_r\}$이라 하자. $H^0(O)$는 $1$차원이고, $k \ne 0, n$이면 $H^k(O) = \{0\}$이다. $u_i(x) = \lVert x - p_i \rVert^{-1}(x - p_i)$로 정한 $u_i : O \to \mathbb{S}^n$에 대하여 $(c_1, \dots, c_r)$를 $\sum_i u_i^*c_i$로 보내는 사상 $H^n(\mathbb{S}^n)^r \to H^n(O)$는 동형사상이다. 그래서 $\dim H^n(O) = r$이다. $n = 1$이면 $x$를 $x - p_i$로 보내는 사상으로 $\vartheta$를 당긴 $r$개의 형식의 류가 $H^1(O)$의 기저이다.
:::

:::english
For $n \ge 1$ let $U = \mathbb{S}^n - \{e_{n+1}\}$, $V = \mathbb{S}^n - \{-e_{n+1}\}$, $W = U \cap V$, and let $j : \mathbb{S}^{n-1} \to W$ be $j(y) = (y, 0)$. Let $\lambda$ be the pullback to $\mathbb{S}^1$ of the angle form, and $\lambda_I$ the wedge products of its pullbacks to $(\mathbb{S}^1)^n$.

1. (Spheres) For $n \ge 1$, $H^k(\mathbb{S}^n)$ has dimension $1$ for $k = 0, n$ and is zero otherwise. $H^0(\mathbb{S}^0)$ has dimension $2$.
2. (From the equator) $j$ is a smooth homotopy equivalence. For $n \ge 2$ and $k \ge 1$, $\delta \circ (j^*)^{-1} : H^k(\mathbb{S}^{n-1}) \to H^{k+1}(\mathbb{S}^n)$ is an isomorphism. For $n = 1$, $\delta c_+$ is a basis of $H^1(\mathbb{S}^1)$, where $c_+$ is the class of the indicator function of the component $z_1 > 0$ of $W$. So is $[\lambda]$.
3. (Product with a circle) $(a, b) \to \pi^*a + \pi^*b \wedge \operatorname{pr}^*[\lambda]$ is an isomorphism $H^k(M) \oplus H^{k-1}(M) \to H^k(M \times \mathbb{S}^1)$.
4. (Tori) The classes $[\lambda_I]$ with $|I| = k$ form a basis of $H^k((\mathbb{S}^1)^n)$, whose dimension is $C(n, k)$.
5. (Punctured Euclidean space) If $O$ is $\mathbb{R}^{n+1}$ minus $r$ distinct points, $n \ge 1$, then $\dim H^0(O) = 1$, $\dim H^n(O) = r$ and the other groups vanish. Sums of pullbacks by the maps $x \to (x - p_i)/\lVert x - p_i \rVert$ give $H^n(\mathbb{S}^n)^r \cong H^n(O)$.
:::

## 직관

구면에서 한 점을 빼면 나머지는 반대쪽 점으로 매끄럽게 줄어듭니다. 그래서 두 조각 $U$와 $V$에는 $1$차 이상의 코호몰로지가 없고, 구면의 코호몰로지는 모두 겹친 부분에서 연결 준동형을 타고 올라온 것입니다. 겹친 부분은 적도로 줄어들고 적도는 한 차원 낮은 구면입니다. 이렇게 차원을 하나씩 낮추어 점 두 개인 $\mathbb{S}^0$에 이릅니다. 원의 $1$차 류는 두 점을 구별하는 함수가 한 단계 올라온 것입니다.

원을 곱할 때는 원의 방향을 쓰지 않는 형식과 원의 방향을 한 번 쓰는 형식이 따로 남습니다. 앞의 것이 $\pi^*a$이고 뒤의 것이 $\pi^*b \wedge \operatorname{pr}^*[\lambda]$입니다. 원을 두 번 쓰는 형식은 $\lambda \wedge \lambda = 0$이라 없습니다.

## 증명

:::idea
(1)과 (2)는 구면을 두 점 가운데 하나씩 뺀 열린집합으로 나누고 $n$에 관한 귀납으로 증명한다. (3)은 원만 둘로 나누고 $M$은 그대로 둔다. 사상 $s$가 $(a, b)$를 $(a - b, a - b)$로 보내는 꼴이 되어 핵과 상이 눈에 보인다.
:::

:::hint
$\mathbb{S}^n - \{e_{n+1}\}$의 점 $z$와 $-e_{n+1}$을 잇는 선분은 원점을 지나지 않는다. 노름으로 나누면 무엇이 되는가?
:::

:::hint
(3)에서 $H^{k-1}(M \times W)$는 $H^{k-1}(M)$ 두 벌이다. $(b, 0)$의 $\delta$를 마이어–비토리스 완전열의 (4)와 (6)으로 계산한다.
:::

:::proof
$\rho(x) = \lVert x \rVert^{-1}x$로 쓰고, $z \in \mathbb{S}^n$의 처음 $n$개의 좌표를 $z'$으로 쓴다.

**(2)의 앞부분.** $z \in U$이고 $0 \le t \le 1$이면 $(1 - t)z - te_{n+1} \ne 0$이다. $0$이라면 두 단위벡터의 길이를 견주어 $t = \frac{1}{2}$이고 $z = e_{n+1}$이기 때문이다. $F(t, z) = \rho((1 - t)z - te_{n+1})$은 이 벡터가 $0$이 아닌 열린집합에서 매끄럽다. $0 \le t \le 1$이고 그 값이 $e_{n+1}$이면 $(1 - t)z = ce_{n+1}$인 $c > 0$이 있으므로 $z = e_{n+1}$인데, 이것은 $U$의 점이 아니다. 그래서 $[0, 1] \times U$의 어떤 열린 근방에서 $F$의 값은 $U$에 들고, 호모토피 불변성의 (3)의 (i)에 의해 $U$의 항등사상은 상수 사상과 매끄럽게 호모토픽이다. 그 항목의 (4)의 (iv)에 의해 $H^0(U)$는 $1$차원이고 $k \ge 1$이면 $H^k(U) = \{0\}$이다. 마지막 좌표의 부호를 바꾸는 미분동형이 $V$를 $U$로 보내므로 $V$도 그렇다.

$z \in W$이면 $z' \ne 0$이다. $q : W \to \mathbb{S}^{n-1}$을 $q(z) = \lVert z' \rVert^{-1}z'$으로 정하면 $q \circ j$는 항등사상이고, $F(t, z) = \rho(z', tz_{n+1})$은 $j \circ q$에서 $W$의 항등사상으로의 매끄러운 호모토피이다. 그러므로 $j$는 매끄러운 호모토피 동치이다.

**(1), (2).** $\mathbb{S}^0$은 점 두 개인 $0$차원 다양체이므로 드람 코호몰로지의 (1)과 (4)에서 나온다. $n \ge 1$이라 하고 마이어–비토리스 완전열을 쓴다. $H^0(U)$와 $H^0(V)$는 상수함수로 이루어지므로 $s(a, b) = a - b$의 핵은 $a = b$인 쌍 전체이고 $1$차원이며, $s$의 상은 $W$의 상수함수 전체이고 $1$차원이다. $r$가 단사이므로 $H^0(\mathbb{S}^n)$은 $1$차원이다. $k \ge 1$이면 $H^k(U) \oplus H^k(V) = \{0\}$이므로
$$
\begin{aligned}
&H^0(W) / \operatorname{Ran} s \\
&\quad \cong H^1(\mathbb{S}^n), \\
&H^k(W) \cong H^{k+1}(\mathbb{S}^n) \\
&\quad (k \ge 1)
\end{aligned}
$$
이고 두 동형은 모두 $\delta$가 준다. $j^* : H^k(W) \to H^k(\mathbb{S}^{n-1})$이 동형사상이므로 둘째 줄이 (i)이다. 이것은 $n = 1$이어도 성립하고, 그때 양쪽은 모두 $\{0\}$이다.

$n = 1$이면 $H^0(W)$는 $H^0(\mathbb{S}^0)$과 동형이므로 $2$차원이고 $W$의 연결 성분은 둘이다. $W_+$와 $W_-$는 공집합이 아닌 열린집합이고 만나지 않으므로 이 둘이 성분이다. $H^1(\mathbb{S}^1)$은 $1$차원이고, $c_+$는 상수함수가 아니므로 $\delta c_+ \ne 0$이다. 이것이 (ii)이다. $k \ge 2$이면 $H^k(\mathbb{S}^1) = \{0\}$이다.

$n \ge 2$이고 $n - 1$에서 (1)이 성립한다고 하자. $H^0(W)$는 $H^0(\mathbb{S}^{n-1})$과 동형이므로 $1$차원이고 $s$가 전사여서 $H^1(\mathbb{S}^n) = \{0\}$이다. $k \ge 2$이면 $H^k(\mathbb{S}^n) \cong H^{k-1}(\mathbb{S}^{n-1})$이고, 귀납 가정에 의해 이것은 $k = n$일 때 $1$차원, 아니면 $\{0\}$이다.

(iii) 드람 코호몰로지의 (7)과 [[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1)에 의해 $[\vartheta] \ne 0$이고, 호모토피 불변성의 (4)의 (v)에 의해 포함사상의 당김은 동형사상이므로 $[\lambda] \ne 0$이다. $H^1(\mathbb{S}^1)$이 $1$차원이므로 기저이다.

**(3).** $n = 1$일 때의 $U$, $V$, $W_+$, $W_-$를 쓰고 $M \times \mathbb{S}^1$을 $M \times U$와 $M \times V$로 나눈다. $U$의 항등사상과 상수 사상 사이의 매끄러운 호모토피를 둘째 성분에만 쓰면, $\pi$를 제한한 $M \times U \to M$은 매끄러운 호모토피 동치이다. $V$도 그렇다. 위의 호모토피 $\rho(z', tz_2)$는 $z_1$의 부호를 바꾸지 않고 $W_+$를 한 점 $(1, 0)$으로 모으므로 $W_+$와 $W_-$도 그렇다. 그러므로 $\pi^*$를 통해
$$
\begin{aligned}
&H^k(M \times U) \oplus H^k(M \times V) \\
&\qquad \cong H^k(M) \oplus H^k(M), \\
&H^k(M \times W) \\
&\qquad \cong H^k(M) \oplus H^k(M)
\end{aligned}
$$
로 본다. 둘째 줄은 $W_+$와 $W_-$의 몫이고 드람 코호몰로지의 (5)이다. $\pi$를 제한한 것들이 서로 맞으므로, 이렇게 보면 $r(\pi^*a) = (a, a)$이고 $s(a, a') = (a - a', a - a')$이다.

$\operatorname{Ker} s = \{(a, a)\} = r(\pi^*H^k(M))$이고 $\operatorname{Ran} r = \operatorname{Ker} s$이므로 $r \circ \pi^*$는 $H^k(M)$에서 $\operatorname{Ran} r$로의 동형사상이다. 그래서 $H^k(M \times \mathbb{S}^1)$의 원소는 $\pi^*a$와 $\operatorname{Ker} r$의 원소의 합으로 꼭 한 가지로 적힌다. 한편 $\operatorname{Ker} r = \operatorname{Ran} \delta$이고, $k - 1$차의 $\operatorname{Ker}\delta = \operatorname{Ran} s$는 $(b, b)$ 전체이다. $(b, b') = (b - b', 0) + (b', b')$이므로 $b$를 $\delta(b, 0)$으로 보내는 것은 $H^{k-1}(M)$에서 $\operatorname{Ker} r$로의 동형사상이다.

$(b, 0)$에 해당하는 류는 $(\operatorname{pr}|_{M \times W})^*c_+ \wedge (\pi^*b)|_{M \times W}$이다. 마이어–비토리스 완전열의 (6)과 (4)에 의해
$$
\begin{aligned}
\delta(b, 0) &= \operatorname{pr}^*(\delta c_+) \wedge \pi^*b \\
&= (-1)^{k-1}\,\pi^*b \wedge \operatorname{pr}^*(\delta c_+)
\end{aligned}
$$
이다. 오른쪽의 $\delta$는 $\mathbb{S}^1$의 것이다. (2)에 의해 $\delta c_+ = \kappa[\lambda]$인 실수 $\kappa \ne 0$이 있으므로 $b$를 $\pi^*b \wedge \operatorname{pr}^*[\lambda]$로 보내는 것도 $H^{k-1}(M)$에서 $\operatorname{Ker} r$로의 동형사상이다.

**(4).** $n$에 관한 귀납으로 증명한다. $n = 1$이면 (1)과 (2)의 (iii)이다. $n \ge 2$이면 $M = (\mathbb{S}^1)^{n-1}$에 (3)을 쓴다. $\pi^*$는 $[\lambda_I]$를 $[\lambda_I]$로 보내고, $I \subseteq \{1, \dots, n-1\}$의 원소가 $k - 1$개이면 $\pi^*[\lambda_I] \wedge [\lambda_n] = [\lambda_{I \cup \{n\}}]$이다. 그러므로 $n$을 품지 않은 $I$와 품은 $I$의 류를 모은 것이 기저이다. 그 수는 파스칼 규칙에 의해 $C(n-1, k) + C(n-1, k-1) = C(n, k)$이다.

**(5).** $r$에 관한 귀납으로 증명한다. $r = 0$이면 드람 코호몰로지의 (6)이고, $r = 1$이면 평행이동과 호모토피 불변성의 (4)의 (v), (1)에서 나온다. $r \ge 2$라 하자. $O' = \mathbb{R}^{n+1} - \{p_1, \dots, p_{r-1}\}$과 $O'' = \mathbb{R}^{n+1} - \{p_r\}$의 합집합은 $\mathbb{R}^{n+1}$이고 교집합은 $O$이다. $k \ge 1$이면 $H^k(\mathbb{R}^{n+1}) = H^{k+1}(\mathbb{R}^{n+1}) = \{0\}$이므로 $(a, b)$를 $a|_O - b|_O$로 보내는 것은 $H^k(O') \oplus H^k(O'')$에서 $H^k(O)$로의 동형사상이다. $b$의 부호를 바꾸어도 동형사상이므로 $k = n$에서 주장이 나오고, $k \ne n$이면 $H^k(O) = \{0\}$이다. $k = 0$에서는 완전열
$$
\begin{aligned}
0 &\to H^0(\mathbb{R}^{n+1}) \to H^0(O') \oplus H^0(O'') \\
&\to H^0(O) \to 0
\end{aligned}
$$
과 [[rank-nullity-theorem|차원 정리]]에 의해 $\dim H^0(O) = 2 - 1 = 1$이다. $n = 1$일 때는 $\rho^*[\lambda] = [\vartheta]$이므로, $x - p_i$로 당기면 $u_i^*[\lambda]$가 진술의 류이다.
:::

## 예시와 반례

:::example[두 원의 곱]
$(\mathbb{S}^1)^2$의 코호몰로지의 차원은 $0$차, $1$차, $2$차에서 $1$, $2$, $1$입니다. $H^1$의 기저는 $[\lambda_1]$, $[\lambda_2]$이고 $H^2$의 기저는 그 곱 $[\lambda_1] \wedge [\lambda_2]$입니다. 같은 차원의 구면 $\mathbb{S}^2$는 $1$, $0$, $1$이므로 둘은 미분동형이 아닙니다. 원환면에서는 $1$차 류의 곱이 $2$차에서 $0$이 아니고, 구면에서는 $1$차 류가 $0$뿐이라 그런 곱이 없습니다.
:::

:::example[구면과 원의 곱]
$M = \mathbb{S}^2$에 (3)을 쓰면 $\mathbb{S}^2 \times \mathbb{S}^1$의 차원은 $0$차부터 $1$, $1$, $1$, $1$입니다. $\mathbb{S}^3$은 $1$, $0$, $0$, $1$입니다.
:::

:::counterexample[무한히 많은 점을 뺀 평면]
$O = \mathbb{R}^2 - \{(i, 0) : i \in \mathbb{N}\}$이면 $H^1(O)$는 유한차원이 아닙니다. $p_i = (i, 0)$이고 $\vartheta_i$가 $x - p_i$로 당긴 각 형식일 때, $c_1\vartheta_1 + \dots + c_r\vartheta_r = df$라 합시다. $p_i$를 중심으로 하고 반지름이 $\frac{1}{2}$인 공에서 중심을 뺀 곳으로 제한하면 $i$가 아닌 항은 공 전체에서 닫힌 형식이라 완전 형식이므로 $c_i\vartheta_i$도 완전 형식입니다. [[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (2)에 의해 $c_i = 0$입니다. 그래서 $[\vartheta_1], \dots, [\vartheta_r]$는 모든 $r$에서 일차독립입니다.
:::

## 확인 질문

:::check[$H^1(\mathbb{S}^2) = \{0\}$인데 $\mathbb{S}^2$에서 점 하나를 빼거나 둘을 빼면 어떻게 되는가?]
하나를 빼면 상수 사상과 호모토픽인 항등사상을 가지므로 $H^1 = \{0\}$입니다. $\{e_3, -e_3\}$을 빼면 적도의 원과 코호몰로지가 같아져 $H^1$이 $1$차원이고 $H^2 = \{0\}$입니다.
:::

:::check[$(\mathbb{S}^1)^3$ 위의 닫힌 $2$-형식 $\omega$의 류는 실수 몇 개로 정해지는가?]
$C(3, 2) = 3$개입니다. $[\omega] = a[\lambda_1 \wedge \lambda_2] + b[\lambda_1 \wedge \lambda_3] + c[\lambda_2 \wedge \lambda_3]$인 $a$, $b$, $c$가 꼭 하나씩 있습니다.
:::
