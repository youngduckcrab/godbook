---
title: 콤팩트 받침 코호몰로지
title_en: "Cohomology with Compact Supports"
aliases: ["콤팩트 받침 드람 코호몰로지", "콤팩트 받침의 푸앵카레 보조정리", "올을 따른 적분", "compactly supported de Rham cohomology", "Poincaré lemma for compact supports", "integration along the fiber"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55N30"]
level: grad
summary: "받침이 콤팩트한 형식만으로 만든 드람 코호몰로지를 정의한다. 직선을 곱하면 차수가 하나 올라간다는 것을 올을 따른 적분으로 증명하고, 유클리드 공간과 그 볼록 열린집합에서는 최고 차수만 남으며 그 류가 적분값으로 정해진다는 것을 보인다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, abstract-manifold-with-boundary, abstract-oriented-manifold, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, interior-product-and-lie-derivative-of-forms, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, integral-of-a-form-on-a-manifold, stokes-theorem-on-a-manifold, smooth-partition-of-unity-on-a-manifold, flow-on-an-abstract-manifold, parameter-integral-on-an-open-set, smooth-bump-functions, locally-constant-function, convex-set, convex-hull-of-compact-set, heine-borel-in-rn, distance-to-a-set, quotient-module, connected-space]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "6장 Top cohomology, Poincare duality, and degree, 1절 Compactly supported cohomology, Theorem 1.1과 Exercise 1, p.49–52"
    checked: original
    note: "정의는 p.49, 유클리드 공간의 계산은 Theorem 1.1이다. 출처는 n이 0, 1, 2인 경우를 손으로 보인 뒤 p.51–52에서 적분, 늘리기, 호모토피 연산자 셋으로 일반의 경우를 다루고, 연산자의 식의 부호들은 Exercise 1에서 정하게 한다. 이 항목의 (2)는 차수에 따른 부호를 식에 적는다."
  - ref: rossetti-differentiable-manifolds
    loc: "Compactly Supported Cohomology, Differentiable Manifolds.tex:3232–3440, 3547"
    checked: original
    note: "정의는 3248–3253행, 당김이 콤팩트한 받침을 지키지 않을 수 있다는 것은 3255–3263행, 올을 따른 적분은 3268–3324행, (2)의 식과 같은 꼴의 호모토피 공식은 3353–3364행, 유클리드 공간의 계산은 3405–3434행이다. 출처는 dt를 품지 않은 형식의 계산을 비슷하다고만 적고, 이 항목은 두 부분을 함께 계산한다. 볼록한 부분집합의 경우는 3436–3440행에서 유클리드 공간과 미분동형인 경우로 말하고, 이 항목의 (4)는 그 미분동형을 쓰지 않고 흐름으로 증명한다. 콤팩트한 다양체에서 두 코호몰로지가 같다는 것은 3547행에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식과 당김은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], 볼록은 [[convex-set|볼록집합]], 받침과 $\Omega^k_c(M)$, $0$으로 늘리기는 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]], $H^k(M)$은 [[de-rham-cohomology|드람 코호몰로지]], 고유 사상은 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]], 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 것이다. 이 항목의 다양체에는 경계가 없다. $M$은 $m$차원 다양체이고 $k$는 정수이며, $k < 0$이면 $\Omega^k_c(M) = \{0\}$으로 둔다.

**콤팩트 받침 코호몰로지.** $\operatorname{supp} d\omega \subseteq \operatorname{supp} \omega$이므로 $d$는 $\Omega^k_c(M)$을 $\Omega^{k+1}_c(M)$으로 보낸다. $d\omega = 0$인 $\omega \in \Omega^k_c(M)$ 전체를 $Z^k_c(M)$, $d\eta$, $\eta \in \Omega^{k-1}_c(M)$ 전체를 $B^k_c(M)$이라 하고 [[quotient-module|몫공간]]
$$
H^k_c(M) = Z^k_c(M) / B^k_c(M)
$$
을 $M$의 $k$차 **콤팩트 받침 코호몰로지**(cohomology with compact supports)라 한다. $\omega \in Z^k_c(M)$의 잉여류를 $[\omega]_c$로 쓴다.

**열린집합에서 늘리기.** $O \subseteq M$이 열린집합이고 $\omega \in \Omega^k_c(O)$이면 $M - O$에서 $0$으로 늘린 것을 $j_*\omega \in \Omega^k_c(M)$으로 쓴다. 이것은 $d$와 바뀌므로 류에도 $j_*[\omega]_c = [j_*\omega]_c$인 선형사상 $j_* : H^k_c(O) \to H^k_c(M)$을 준다.

**올을 따른 적분.** $\pi : M \times \mathbb{R} \to M$이 사영이고 $i_t(p) = (p, t)$라 하자. 여기서는 시간을 곱의 뒷자리에 두고, $\partial_t$는 시간 방향의 좌표 벡터장이다. $e \in C^\infty(\mathbb{R})$는 받침이 콤팩트하고 $\int_{-\infty}^{\infty} e(s)\,ds = 1$인 함수로 하나 고정하고 $E(t) = \int_{-\infty}^{t} e(s)\,ds$라 한다. $\omega \in \Omega^k_c(M \times \mathbb{R})$와 $k \ge 1$에 대하여 $\beta_t = (-1)^{k-1}\,i_t^*(\partial_t \lrcorner \omega) \in \Omega^{k-1}(M)$이라 하고
$$
\begin{aligned}
&\pi_*\omega = \int_{-\infty}^{\infty} \beta_s\,ds, \\
&(K\omega)_{(p,t)} = (d_{(p,t)}\pi)^* \\
&\quad \Bigl(\int_{-\infty}^{t} \beta_s\,ds - E(t)\,\pi_*\omega\Bigr)_p
\end{aligned}
$$
로 정한다. $k \le 0$이면 둘 다 $0$으로 둔다. $\pi_*\omega$를 $\omega$의 **올을 따른 적분**이라 한다. 거꾸로 $\eta \in \Omega^{k-1}_c(M)$에 대하여 $e_*\eta = (e \circ t)\,\pi^*\eta \wedge dt$라 한다.

다음이 성립한다.

1. (기본 성질)
   - (i) $k < 0$이거나 $k > m$이면 $H^k_c(M) = \{0\}$이다. $M$이 콤팩트하면 $H^k_c(M) = H^k(M)$이다.
   - (ii) $H^0_c(M)$은 받침이 콤팩트한 [[locally-constant-function|국소 상수 함수]] 전체의 공간과 같다. $M$이 연결이고 콤팩트가 아니면 $H^0_c(M) = \{0\}$이다.
   - (iii) $F : N \to M$이 매끄러운 고유 사상이면 $F^*[\omega]_c = [F^*\omega]_c$인 선형사상 $F^* : H^k_c(M) \to H^k_c(N)$이 있고, 고유 사상의 합성에서 순서를 바꾸어 합성된다. $F$가 미분동형이면 $F^*$는 동형사상이다.
   - (iv) $M$이 서로소인 열린집합 $M_1$, $M_2$의 합집합이면 $(a, b)$를 $j_*a + j_*b$로 보내는 $H^k_c(M_1) \oplus H^k_c(M_2) \to H^k_c(M)$은 동형사상이다.
   - (v) $M$에 방향이 있으면 $[\omega]_c$를 $\int_M \omega$로 보내는 선형사상 $\int_M : H^m_c(M) \to \mathbb{R}$가 잘 정해진다. $O \subseteq M$이 열린집합이면 $\int_M j_*c = \int_O c$이다.
2. (직선과의 곱) $\pi_*$와 $e_*$는 $d$와 바뀌고 $\pi_*(e_*\eta) = \eta$이며, $\omega \in \Omega^k_c(M \times \mathbb{R})$이면 $K\omega \in \Omega^{k-1}_c(M \times \mathbb{R})$이고
   $$
   \begin{aligned}
   &\omega - e_*(\pi_*\omega) \\
   &\ = (-1)^{k-1}\bigl(d(K\omega) - K(d\omega)\bigr)
   \end{aligned}
   $$
   이다. 따라서 모든 $k$에서
   $$
   \begin{aligned}
   &\pi_* : H^k_c(M \times \mathbb{R}) \\
   &\qquad \to H^{k-1}_c(M)
   \end{aligned}
   $$
   은 동형사상이고 역은 $e_*$이다. $M$에 방향이 있고 $M \times \mathbb{R}$에 곱의 방향을 주면 $\omega \in \Omega^{m+1}_c(M \times \mathbb{R})$에서 $\int_{M \times \mathbb{R}} \omega = \int_M \pi_*\omega$이다.
3. (유클리드 공간) $n \ge 0$이고 $\mathbb{R}^n$에 표준 방향을 주면 $k \ne n$에서 $H^k_c(\mathbb{R}^n) = \{0\}$이고 $\int_{\mathbb{R}^n} : H^n_c(\mathbb{R}^n) \to \mathbb{R}$는 동형사상이다.
4. (볼록 열린집합) $n \ge 0$이고 $O \subseteq \mathbb{R}^n$이 공집합이 아닌 볼록 열린집합이면 모든 $k$에서 $j_* : H^k_c(O) \to H^k_c(\mathbb{R}^n)$은 동형사상이다. 따라서 $M$이 $\mathbb{R}^m$의 공집합이 아닌 볼록 열린집합과 미분동형이면 $k \ne m$에서 $H^k_c(M) = \{0\}$이고, $M$에 방향을 하나 주면 $\int_M : H^m_c(M) \to \mathbb{R}$는 동형사상이다.
:::

:::english
Manifolds have no boundary and $\Omega^k_c(M)$ is the space of $k$-forms with compact support. **Cohomology with compact supports** is $H^k_c(M) = Z^k_c(M)/B^k_c(M)$, where $B^k_c(M) = d\,\Omega^{k-1}_c(M)$. An open inclusion $O \subseteq M$ induces $j_* : H^k_c(O) \to H^k_c(M)$ by extension by zero. For $\pi : M \times \mathbb{R} \to M$ let $\pi_*$ be **integration along the fiber**, $e_*\eta = e(t)\,\pi^*\eta \wedge dt$ with $\int e = 1$, and $K$ the operator above.

1. (Basics) $H^k_c$ vanishes outside $0 \le k \le m$ and equals $H^k$ for compact $M$. $H^0_c(M)$ consists of the locally constant functions with compact support. Proper maps pull back. $H^k_c$ of a disjoint union of two open sets is the direct sum. On an oriented $M$ the integral is defined on $H^m_c(M)$.
2. (Product with a line) $\pi_*$ and $e_*$ commute with $d$, $\pi_*e_* = 1$ and $1 - e_*\pi_* = (-1)^{k-1}(dK - Kd)$ on $k$-forms. Hence $\pi_* : H^k_c(M \times \mathbb{R}) \cong H^{k-1}_c(M)$, and $\int_{M \times \mathbb{R}} \omega = \int_M \pi_*\omega$ in top degree.
3. (Euclidean space) $H^k_c(\mathbb{R}^n) = \{0\}$ for $k \ne n$, and integration is an isomorphism $H^n_c(\mathbb{R}^n) \cong \mathbb{R}$.
4. (Convex open sets) For a nonempty convex open $O \subseteq \mathbb{R}^n$, $j_* : H^k_c(O) \to H^k_c(\mathbb{R}^n)$ is an isomorphism for every $k$.
:::

## 직관

받침이 콤팩트한 형식이 완전 형식이라고 해도 원시형식의 받침까지 콤팩트하다는 보장은 없습니다. $\mathbb{R}$에서 $f\,dx$의 원시함수는 $\int_{-\infty}^{x} f + c$인데, 이것이 왼쪽 끝과 오른쪽 끝에서 모두 $0$이려면 $c = 0$이고 $\int f = 0$이어야 합니다. 그래서 적분값이 걸림돌로 남고, (3)은 모든 차원에서 걸림돌이 이것 하나뿐이라고 말합니다.

(2)의 연산자 $K$는 이 계산을 매개변수 $p$마다 한 것입니다. $\omega$의 시간 방향 성분을 왼쪽 끝에서부터 적분하면 오른쪽 끝에서 $\pi_*\omega$가 남습니다. 그래서 총량이 같은 표준 모양 $E(t)\,\pi_*\omega$를 미리 빼 줍니다. 뺀 만큼이 식의 $e_*(\pi_*\omega)$입니다.

보통의 코호몰로지에서는 $\mathbb{R}$를 곱해도 아무 일이 없었습니다. 여기서는 차수가 하나 올라갑니다. 콤팩트 받침 코호몰로지는 다양체를 줄여서 계산하는 양이 아니라 끝이 어떻게 열려 있는지를 함께 재는 양입니다.

(4)의 볼록 열린집합은 $\mathbb{R}^n$과 미분동형이지만 그것을 증명하려면 경계 가까이에서 손이 많이 갑니다. 여기서는 그 대신 원시형식의 받침을 흐름으로 안쪽에 밀어 넣습니다.

## 증명

:::idea
(2)는 차트에서 $\omega$를 $dt$가 없는 부분과 있는 부분으로 나누어 직접 계산한다. (3)은 (2)를 차원에 관해 되풀이한 것이다. (4)에서는 $\mathbb{R}^n$에서 얻은 원시형식 $\eta$의 받침을, $\omega$의 받침 가까이는 가만히 두고 나머지를 한 점으로 끌어당기는 흐름으로 볼록집합 안에 모은다.
:::

:::hint
함수 $b(p, t)$에 대하여 $\int_{-\infty}^{t} b\,ds - E(t)\int_{-\infty}^{\infty} b\,ds$를 $t$로 미분하면 무엇이 되는가? $b = \frac{\partial a}{\partial t}$이고 $a$의 받침이 콤팩트하면 이 함수는 무엇인가?
:::

:::hint
(4)에서 콤팩트 집합 $L = \operatorname{conv}(\cdots) \subseteq O$가 원점에 대해 별 모양이면, 원점으로 곧장 향하는 흐름은 $L$에 한 번 들어온 점을 내보내지 않는다.
:::

:::proof
**(1).** (i) $k > m$이면 $\Omega^k(M) = \{0\}$이고, $M$이 콤팩트하면 $\Omega^k_c(M) = \Omega^k(M)$이다. (ii) $B^0_c(M) = \{0\}$이고 드람 코호몰로지의 (4)에 의해 $df = 0$인 것은 정확히 $f$가 국소 상수일 때이다. $M$이 연결이면 국소 상수 함수는 상수이고, $M$이 콤팩트가 아니면 $0$이 아닌 상수의 받침 $M$은 콤팩트가 아니다. (iii) 차트로 정의한 경계가 있는 다양체의 (5)의 (i)에 의해 $F^*$는 $\Omega^k_c(M)$을 $\Omega^k_c(N)$으로 보내고 $d$와 바뀐다. 합성과 역은 형식의 당김에서 나온다. (iv) 콤팩트 집합 $C \subseteq M$과 $M_i$의 교집합은 $C$에서 닫혀 있으므로 콤팩트하다. 따라서 $\omega$를 $(\omega|_{M_1}, \omega|_{M_2})$로 보내는 것이 형식의 수준에서 역이다. (v) $m \ge 1$이면 [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (2)에 의해 $\int_M d\eta = 0$이고, $m = 0$이면 $B^0_c(M) = \{0\}$이다. 뒤의 등식은 다양체 위의 적분의 (2)의 (iii)이다.

**(2).** $k < 0$이면 볼 것이 없으므로 $k \ge 0$이라 하자. $\operatorname{supp} \omega$의 $\mathbb{R}$로의 사영은 콤팩트하므로 $|t| \ge R$이면 $\omega_{(p,t)} = 0$이고 $e(t) = 0$인 $R > 0$을 잡는다. $M$의 차트 $(U, x)$에서 만든 $U \times \mathbb{R}$의 차트 $(x_1, \dots, x_m, t)$에서
$$
\begin{aligned}
\omega &= \sum_I a_I\,dx_I \\
&\quad + \sum_J b_J\,dx_J \wedge dt
\end{aligned}
$$
로 쓴다. $I$는 원소가 $k$개, $J$는 $k - 1$개인 $\{1, \dots, m\}$의 부분집합이고 $k = 0$이면 둘째 합은 없다. [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기]]의 (1)의 (iii)에 의해 $\partial_t \lrcorner (dx_J \wedge dt) = (-1)^{k-1}dx_J$이므로 $\beta_t = \sum_J b_J(\cdot, t)\,dx_J$이다. 그래서 함수 $b$에 대하여
$$
\begin{aligned}
\bar b(p) &= \int_{-R}^{R} b(p, s)\,ds, \\
\Lambda b(p, t) &= \int_{-R}^{t} b(p, s)\,ds - E(t)\,\bar b(p)
\end{aligned}
$$
로 쓰면
$$
\begin{aligned}
&\pi_*\omega = \sum_J \bar b_J\,dx_J, \\
&K\omega = \sum_J \Lambda b_J\,dx_J, \\
&e_*(\pi_*\omega) = \sum_J e\,\bar b_J\,dx_J \wedge dt
\end{aligned}
$$
이다. 변수를 바꾸면 $\int_{-R}^{t} b(p, s)\,ds = (t + R)\int_0^1 b(p, -R + u(t + R))\,du$이므로 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)와 (3)을 거듭 써서 $\bar b$와 $\Lambda b$는 매끄럽고, $x_i$에 관한 편미분은 적분과 바뀐다. $t < -R$이면 $\Lambda b = 0$이고, $t > R$이면 $E(t) = 1$이므로 $\Lambda b = \bar b - \bar b = 0$이다. 따라서 $\pi_*\omega$의 받침은 콤팩트 집합 $\pi(\operatorname{supp} \omega)$에, $K\omega$의 받침은 $\pi(\operatorname{supp} \omega) \times [-R, R]$에 포함된다. $e_*\eta$의 받침은 $\operatorname{supp} \eta \times \operatorname{supp} e$에 포함된다.

미분하면
$$
\begin{aligned}
d\omega &= \sum_{I,i} \frac{\partial a_I}{\partial x_i}\,dx_i \wedge dx_I \\
&\quad + (-1)^k \sum_I \frac{\partial a_I}{\partial t}\,dx_I \wedge dt \\
&\quad + \sum_{J,i} \frac{\partial b_J}{\partial x_i}\,dx_i \wedge dx_J \wedge dt
\end{aligned}
$$
이다. 둘째 줄은 $dt \wedge dx_I = (-1)^k\,dx_I \wedge dt$에서 나온다. $a_I$는 $|t| \ge R$에서 $0$이므로 $\frac{\partial a_I}{\partial t}$의 $-R$에서 $R$까지의 적분은 $0$이고 $\Lambda \frac{\partial a_I}{\partial t} = a_I$이다. 그러므로
$$
\begin{aligned}
\pi_*(d\omega) &= \sum_{J,i} \frac{\partial \bar b_J}{\partial x_i}\,dx_i \wedge dx_J \\
&= d(\pi_*\omega), \\
K(d\omega) &= (-1)^k \sum_I a_I\,dx_I \\
&\quad + \sum_{J,i} \frac{\partial (\Lambda b_J)}{\partial x_i}\,dx_i \wedge dx_J
\end{aligned}
$$
이다. $\frac{\partial}{\partial t}\Lambda b = b - e\,\bar b$이고 $dt \wedge dx_J = (-1)^{k-1}dx_J \wedge dt$이므로
$$
\begin{aligned}
d(K\omega) &= \sum_{J,i} \frac{\partial (\Lambda b_J)}{\partial x_i}\,dx_i \wedge dx_J \\
&\quad + (-1)^{k-1} \sum_J (b_J - e\,\bar b_J) \\
&\qquad\qquad dx_J \wedge dt
\end{aligned}
$$
이다. 빼면
$$
\begin{aligned}
&d(K\omega) - K(d\omega) \\
&\ = (-1)^{k-1}\bigl(\omega - e_*(\pi_*\omega)\bigr)
\end{aligned}
$$
이다. $k = 0$이면 $K\omega = 0$, $\pi_*\omega = 0$이고 $K(d\omega) = \omega$이므로 이 식이 성립한다. $d(e_*\eta) = e_*(d\eta)$인 것은 $d(e \circ t) \wedge \pi^*\eta \wedge dt$가 $dt$를 두 번 품어 $0$이기 때문이고, $\pi_*(e_*\eta) = \eta$는 $\int e = 1$에서 나온다.

$\pi_*$와 $e_*$는 $d$와 바뀌므로 류에도 사상을 준다. $d\omega = 0$이면 $\omega - e_*(\pi_*\omega) = (-1)^{k-1}d(K\omega)$이므로 둘은 서로 역이다.

$\omega \in \Omega^{m+1}_c(M \times \mathbb{R})$이면 $d\omega = 0$이므로 (1)의 (v)에 의해 $\int \omega = \int e_*(\pi_*\omega)$이다. $\rho : M \times \mathbb{R} \to \mathbb{R}$가 사영이면 $e_*(\pi_*\omega) = \pi^*(\pi_*\omega) \wedge \rho^*(e\,dt)$이므로 다양체 위의 적분의 (5)에 의해 이것은 $\int_M \pi_*\omega \cdot \int_{\mathbb{R}} e\,dt = \int_M \pi_*\omega$이다.

**(3).** $n$에 관한 귀납이다. $n = 0$이면 $H^0_c(\mathbb{R}^0) = \Omega^0(\mathbb{R}^0)$이고 적분은 $0$에서의 값이다. $n \ge 1$이면 $\mathbb{R}^n = \mathbb{R}^{n-1} \times \mathbb{R}$이고 $dx_1 \wedge \dots \wedge dx_n$이 양의 부피형식이므로 표준 방향은 곱의 방향이다. (2)에 의해 $H^k_c(\mathbb{R}^n) \cong H^{k-1}_c(\mathbb{R}^{n-1})$이고 $k = n$에서 적분은 동형사상 $\pi_*$와 $\int_{\mathbb{R}^{n-1}}$의 합성이다.

**(4).** $n = 0$이면 $O = \mathbb{R}^0$이다. $n \ge 1$이라 하자. 공집합이 아닌 볼록 열린집합 $O$는 연결이고 콤팩트가 아니다. 콤팩트하면 $O$는 $\mathbb{R}^n$에서 열려 있고 닫혀 있어 $\mathbb{R}^n$이 되는데 $\mathbb{R}^n$은 콤팩트가 아니기 때문이다. 따라서 $k \le 0$에서는 양쪽이 (1)의 (ii)에 의해 $0$이다. $k \ge 1$이라 하자.

(전사) $k \ne n$이면 $H^k_c(\mathbb{R}^n) = \{0\}$이다. $k = n$이면 $O$에 든 닫힌 공 안에 받침이 있고 적분이 $1$인 $f\,dx_1 \wedge \dots \wedge dx_n$이 [[smooth-bump-functions|범프 함수]]로 만들어지고, (3)에 의해 그 류가 $H^n_c(\mathbb{R}^n)$을 생성한다.

(단사) $\omega \in Z^k_c(O)$이고 $j_*\omega = d\eta$, $\eta \in \Omega^{k-1}_c(\mathbb{R}^n)$이라 하자. 받침이 $O$에 포함되는 콤팩트 집합인 $\eta'$으로 $d\eta' = j_*\omega$인 것을 만들면 된다. $\omega = 0$이면 $\eta' = 0$이다. $\omega \ne 0$이면 평행이동하여 $0 \in S = \operatorname{supp} \omega$라 하자. $S$는 $O$의 콤팩트 부분집합이고 [[distance-to-a-set|집합까지의 거리]]는 연속이므로 $\delta > 0$이 있어 $S_\delta = \{x : \operatorname{dist}(x, S) \le \delta\}$가 $O$에 포함된다. $S_\delta$는 닫혀 있고 유계이므로 [[heine-borel-in-rn|콤팩트]]하고, [[convex-hull-of-compact-set|콤팩트 집합의 볼록 껍질]]의 (1)에 의해
$$
L = \operatorname{conv} S_\delta
$$
도 콤팩트하며, $O$가 볼록이므로 $L \subseteq O$이다. $0 \in S$이므로 $C(0, \delta) \subseteq L$이다. $R > \delta$를 $\operatorname{supp} \eta \subseteq C(0, R)$이게 잡는다.

범프 함수의 (4)로 $S$를 포함하는 어떤 열린집합 $P$에서 $\chi = 1$이고 $\{x : \operatorname{dist}(x, S) < \delta\}$ 밖에서 $\chi = 0$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$을, (2)로 $C(0, R)$에서 $\psi = 1$이고 받침이 콤팩트한 매끄러운 $\psi : \mathbb{R}^n \to [0, 1]$을 잡는다. $L$ 밖에서는 $\chi = 0$이다. $\beta = (1 - \chi)\psi$라 하고, $x$에서의 값이 $-\beta(x)x$인 벡터장 $Y$의 흐름을 $\theta_t$라 하자. $Y$의 받침이 콤팩트하므로 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (5)에 의해 $Y$는 완비이고 모든 $\theta_t$는 $\mathbb{R}^n$의 미분동형이다.

$p \in \mathbb{R}^n$이고 $c(t) = \theta_t(p)$라 하면 $c'(t) = -\beta(c(t))\,c(t)$이므로
$$
\begin{aligned}
&c(t) = s(t)\,p, \\
&s(t) = \exp\Bigl(-\int_0^t \beta(c(u))\,du\Bigr)
\end{aligned}
$$
이다. 오른쪽의 $s(t)p$를 미분하면 같은 선형 방정식 $y' = -\beta(c(t))\,y$를 만족하고 $t = 0$에서 $p$이기 때문이다. $\beta \ge 0$이므로 $s$는 $0 < s(t) \le 1$이고 늘지 않는다. 따라서 $c(t_0) \in L$이면 $t \ge t_0$인 모든 $t$에서 $c(t)$는 $0$과 $c(t_0)$을 잇는 선분 위에 있으므로 $L$에 든다.

$T = \log(R/\delta) > 0$이라 하자. $p \in C(0, R)$이면 $\theta_T(p) \in L$이다. 아니라면 $0 \le t \le T$인 모든 $t$에서 $c(t) \notin L$이고 $\lVert c(t) \rVert \le R$이므로 $\beta(c(t)) = 1$이다. 그러면 $c(T) = e^{-T}p$의 노름은 $\delta$ 이하이므로 $c(T) \in C(0, \delta) \subseteq L$이 되어 모순이다.

$\eta' = (\theta_T^{-1})^*\eta$라 하자. 그 받침은 $\theta_T(\operatorname{supp} \eta) \subseteq L \subseteq O$이고 콤팩트하다. $P$에서 $Y = 0$이므로 $\theta_T$는 $P$의 모든 점을 고정한다. $P$에서 $\theta_T^{-1}$은 항등사상과 같으므로 $(\theta_T^{-1})^*j_*\omega$는 $P$에서 $j_*\omega$이다. $q \notin P$이면 $\theta_T^{-1}(q) \notin P$이므로 두 형식은 $q$에서 모두 $0$이다. 따라서 $d\eta' = (\theta_T^{-1})^*(d\eta) = j_*\omega$이고, $\eta'$을 $O$로 제한하면 $[\omega]_c = 0$이다.

(미분동형) $x : M \to O$가 $\mathbb{R}^m$의 그런 볼록 열린집합 $O$로 가는 미분동형이면 (1)의 (iii)에 의해 $x^*$는 동형사상이다. $M$은 연결이므로 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 (6)에 의해 $x$는 방향을 지키거나 뒤집고, 다양체 위의 적분의 (2)의 (ii)에 의해 $\int_M x^*c$는 $\int_O c$이거나 $-\int_O c$이다.
:::

## 예시와 반례

:::example[원기둥]
$\mathbb{S}^1 \times \mathbb{R}$에 (2)를 쓰면 $H^k_c(\mathbb{S}^1 \times \mathbb{R}) \cong H^{k-1}(\mathbb{S}^1)$입니다. $H^1_c$와 $H^2_c$가 $1$차원이고 $H^0_c = \{0\}$입니다. $H^1_c$의 생성원은 $e(t)\,dt$입니다. 이 형식은 $d(E(t))$이므로 보통의 코호몰로지에서는 $0$이지만, $E$의 받침은 콤팩트하지 않습니다. 보통의 코호몰로지의 차원은 $H^0$, $H^1$이 $1$, $H^2$가 $0$으로 순서가 거꾸로입니다.
:::

:::example[받침을 밀어 넣는 흐름이 필요한 경우]
$O$가 $\mathbb{R}^2$의 얇은 띠 $\{|x_2| < \varepsilon\}$이고 $\omega$가 그 안의 원점 가까이에 받침이 있는 적분 $0$인 $2$-형식이라 합시다. $\mathbb{R}^2$에서 얻은 원시형식 $\eta$의 받침은 띠를 벗어날 수 있습니다. (4)의 흐름은 $\omega$의 받침 둘레는 그대로 두고 바깥만 원점 쪽으로 당겨 $\eta$의 받침을 띠 안의 볼록 콤팩트 집합으로 옮깁니다. 띠가 유계가 아니라는 것은 아무 문제도 일으키지 않습니다.
:::

:::counterexample[호모토피 불변량이 아니다]
$\mathbb{R}$와 한 점은 매끄럽게 호모토피 동치이지만 $H^0_c(\mathbb{R}) = \{0\}$이고 한 점의 $H^0_c$는 $1$차원입니다. 상수 사상 $\mathbb{R} \to \mathbb{R}^0$은 고유 사상이 아니어서 함수 $1$의 당김이 콤팩트 받침을 갖지 않습니다. (1)의 (iii)에서 고유 사상이라는 가정은 없앨 수 없습니다.
:::

## 확인 질문

:::check[$H^k_c(M) \to H^k(M)$을 $[\omega]_c$를 $[\omega]$로 보내는 것으로 정하면 잘 정해지는가? 늘 단사인가?]
받침이 콤팩트한 $\eta$로 $\omega = d\eta$이면 $[\omega] = 0$이므로 잘 정해집니다. 단사는 아닙니다. $\mathbb{R}$에서 적분이 $1$인 $f\,dx$의 류는 $H^1_c(\mathbb{R})$에서 $0$이 아니고 $H^1(\mathbb{R}) = \{0\}$에서는 $0$입니다.
:::

:::check[(2)에서 $e$를 적분이 $1$인 다른 함수 $e'$으로 바꾸면 류의 사상 $e_*$가 달라지는가?]
달라지지 않습니다. $\pi_*$는 $e$를 쓰지 않고 정했고, $e_*$와 $e'_*$는 모두 $\pi_*$의 역이므로 같습니다.
:::
