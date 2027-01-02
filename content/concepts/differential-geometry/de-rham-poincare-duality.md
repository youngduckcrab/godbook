---
title: 드람 코호몰로지의 푸앵카레 쌍대
title_en: "Poincaré Duality for De Rham Cohomology"
aliases: ["푸앵카레 쌍대 정리", "미분형식의 푸앵카레 쌍대", "적분으로 정한 쌍대", "Poincaré duality via differential forms", "de Rham Poincaré duality"]
kind: theorem
field: differential-geometry
msc: ["58A12", "57R19"]
level: grad
summary: "방향이 있고 유한한 볼록한 좋은 덮개를 갖는 다양체에서, 두 형식의 곱을 적분하는 것이 k차 드람 코호몰로지와 나머지 차수의 콤팩트 받침 코호몰로지의 쌍대공간 사이의 동형사상임을 증명한다. 콤팩트한 경우의 차원의 대칭, 홀수 차원에서 교대합이 0이라는 것, 가운데 차원의 짝홀을 얻는다."
requires: [abstract-smooth-manifold, abstract-oriented-manifold, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, abstract-manifold-with-boundary, integral-of-a-form-on-a-manifold, stokes-theorem-on-a-manifold, de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, convex-good-cover, compactly-supported-cohomology, mayer-vietoris-with-compact-supports, five-lemma, exact-sequence-of-modules, dual-space, dual-map, determinant-of-transpose, de-rham-cohomology-of-spheres, cohomology-of-a-finite-quotient]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "6장 Top cohomology, Poincare duality, and degree, 3절 Poincare duality, Theorem 3.1과 Corollary 3.2, Exercise 2–6, p.54–56"
    checked: original
    note: "(2)는 Theorem 3.1, (3)의 (i)의 차원의 대칭은 Corollary 3.2이고, 짝짓기가 류에 정해진다는 것은 Exercise 2이다. 출처는 증명을 줄거리로 적는다. 좌표 조각의 경우는 6장의 Theorem 1.1로 말하고, 다섯 보조정리와 콤팩트한 받침의 완전열, 두 완전열 사이의 사각형이 부호까지 바뀌는 것을 Exercise 3–5로 남긴다. 이 항목은 이것을 채우고 부호를 적는다. (5)는 단일연결이면 1차와 n − 1차 코호몰로지가 0이라는 Exercise 6과, 단일연결인 3차원 다양체의 코호몰로지가 구면의 것과 같다는 p.55–56의 글과 같은 논법이다."
  - ref: petrov-essence-of-de-rham
    loc: "3절, Theorem 3.3, p.13; 4절, Poincaré Duality, p.17"
    checked: original
    note: "진술은 Theorem 3.3이고, p.17은 두 공간이 유한차원이 되는 가정과 쌍선형 짝짓기를 말로 적고 증명은 다른 책을 가리킨다. p.13에는 두 코호몰로지의 자리를 바꾼 꼴이 늘 성립하지는 않는다는 말이 있고, 반례 '유한한 덮개가 없을 때'의 끝과 같은 내용이다."
  - ref: rossetti-differentiable-manifolds
    loc: "Poincaré Duality, Differentiable Manifolds.tex:3621–3676; Compactly Supported Cohomology, Differentiable Manifolds.tex:3543–3549"
    checked: original
    note: "정리는 3661–3673행이고, 3674–3676행이 좋은 덮개의 귀납과 다섯 보조정리를 쓰는 증명의 생각을 적는다. 연결이고 콤팩트하지 않은 다양체의 최고 차수 코호몰로지가 0이라는 (4)는 3546행에 사실로 적혀 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방향은 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]], 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]], $H^k$와 그 곱은 [[de-rham-cohomology|드람 코호몰로지]], $H^k_c$, 류 $[\omega]_c$, 늘리기 $j_*$는 [[compactly-supported-cohomology|콤팩트 받침 코호몰로지]], 볼록한 좋은 덮개는 [[convex-good-cover|그 항목]], 쌍대공간 $E^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이다. $M$은 방향이 있고 경계가 없는 $m$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이고, 열린집합에는 $M$의 방향을 제한한 방향을 준다. 공집합이어도 되고 연결이 아니어도 된다. $k$는 정수이다.

**쌍대 사상.** $\omega \in \Omega^k(M)$과 $\eta \in \Omega^{m-k}_c(M)$이 닫힌 형식일 때
$$
D_M[\omega]\bigl([\eta]_c\bigr) = \int_M \omega \wedge \eta
$$
로 정한 선형사상 $D_M : H^k(M) \to H^{m-k}_c(M)^\vee$를 **쌍대 사상**이라 한다.

다음이 성립한다.

1. (잘 정해지고 조각과 맞는다) 덮개에 관한 가정은 없다.
   - (i) $D_M$은 대표에 따르지 않고 잘 정해진다.
   - (ii) $O \subseteq M$이 열린집합이면 $u \in H^k(M)$, $c \in H^{m-k}_c(O)$에서 $D_M(u)(j_*c) = D_O(u|_O)(c)$이다.
   - (iii) $M = U \cup V$가 열린집합의 합집합이고 $W = U \cap V$이며 $\delta$와 $d_*$가 순서쌍 $(U, V)$에 대한 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지]]와 [[mayer-vietoris-with-compact-supports|콤팩트 받침 코호몰로지]]의 연결 준동형이면, $u \in H^k(W)$와 $c \in H^{m-k-1}_c(M)$에서
     $$
     \begin{aligned}
     &D_M(\delta u)(c) \\
     &\ = (-1)^{k+1}\,D_W(u)(d_*c)
     \end{aligned}
     $$
     이다.
2. (**푸앵카레 쌍대**) $M$이 유한한 볼록한 좋은 덮개를 가지면 모든 $k$에서 $H^k(M)$과 $H^{m-k}_c(M)$은 유한차원이고
   $$
   D_M : H^k(M) \to H^{m-k}_c(M)^\vee
   $$
   는 동형사상이다. 따라서 $\dim H^k(M) = \dim H^{m-k}_c(M)$이다.

아래에서 $b_k = \dim H^k(M)$으로 쓴다.

3. (콤팩트한 경우) $M$이 콤팩트하다고 하자.
   - (i) $b_k = b_{m-k}$이다. $[\omega] \in H^k(M)$, $[\omega] \ne 0$이면 $\int_M \omega \wedge \eta = 1$인 닫힌 $\eta \in \Omega^{m-k}(M)$이 있다.
   - (ii) $m$이 홀수이면 $\sum_{k=0}^{m} (-1)^k b_k = 0$이다.
   - (iii) $m = 4r + 2$, $r \ge 0$이면 $b_{2r+1}$은 짝수이다.
4. (콤팩트가 아닌 경우) $M$이 연결이고 콤팩트가 아니며 유한한 볼록한 좋은 덮개를 가지면 $H^m(M) = \{0\}$이다.
5. ($3$차원) $M$이 공집합이 아닌 연결 콤팩트 $3$차원 다양체이고 $H^1(M) = \{0\}$이면 $b_0, b_1, b_2, b_3$은 $\mathbb{S}^3$의 것과 같은 $1, 0, 0, 1$이다.
:::

:::english
Let $M$ be an oriented $m$-manifold without boundary. For closed $\omega \in \Omega^k(M)$ and $\eta \in \Omega^{m-k}_c(M)$ put $D_M[\omega]([\eta]_c) = \int_M \omega \wedge \eta$.

1. $D_M$ is well defined, $D_M(u)(j_*c) = D_O(u|_O)(c)$ for open $O \subseteq M$, and for $M = U \cup V$, $W = U \cap V$, $u \in H^k(W)$, $c \in H^{m-k-1}_c(M)$ one has $D_M(\delta u)(c) = (-1)^{k+1}D_W(u)(d_*c)$.
2. (**Poincaré duality**) If $M$ has a finite convex good cover, then $D_M : H^k(M) \to H^{m-k}_c(M)^\vee$ is an isomorphism of finite-dimensional spaces for every $k$.
3. (Compact case) Let $M$ be compact and $b_k = \dim H^k(M)$. Then $b_k = b_{m-k}$ and the pairing is nondegenerate. If $m$ is odd, $\sum (-1)^k b_k = 0$. If $m = 4r + 2$, then $b_{2r+1}$ is even.
4. If $M$ is connected, noncompact and has a finite convex good cover, then $H^m(M) = \{0\}$.
5. If $M$ is a nonempty connected compact $3$-manifold with $H^1(M) = \{0\}$, its Betti numbers are $1, 0, 0, 1$.
:::

## 직관

$k$차 닫힌 형식 $\omega$가 완전 형식이 아니라는 것을 어떻게 알아볼 수 있을까요? 닫힌 $\eta$를 곱해 적분했을 때 $0$이 아니면 됩니다. $\omega = d\xi$이면 $\omega \wedge \eta = d(\xi \wedge \eta)$의 적분은 $0$이기 때문입니다. 쌍대 정리는 이 방법이 늘 통한다고 말합니다. 완전 형식이 아닌 형식마다 그것을 들추어내는 $\eta$가 있고, $\eta$의 받침은 콤팩트하게 잡을 수 있습니다.

원환면에서는 이것을 눈으로 볼 수 있습니다. $[\lambda_1]$의 짝은 $[\lambda_2]$이고 $\int \lambda_1 \wedge \lambda_2 \ne 0$입니다. 한 방향으로 도는 류를 알아보는 것은 그것과 가로지르는 류입니다.

증명은 조각에서 시작합니다. 볼록 열린집합에서는 $H^0$과 $H^m_c$만 남고 둘 다 $1$차원이므로 정리가 바로 보입니다. 두 마이어–비토리스 완전열은 화살표의 방향이 반대인데, 쌍대공간으로 넘어가면 콤팩트 받침 쪽의 방향이 뒤집혀 둘이 나란히 섭니다. 그러면 세 조각에서 참인 것이 전체에서도 참입니다. 부호 $(-1)^{k+1}$은 두 열을 나란히 놓을 때 한 네모만 부호를 달고 바뀐다는 뜻이고, 세로 사상의 부호를 고쳐 없앨 수 있습니다.

이 정리는 삼각분할한 다양체의 호몰로지에 대한 쌍대성과 모양이 같지만 다른 정리입니다. 여기서는 형식과 적분만 쓰고, 두 정리를 견주지 않습니다.

## 증명

:::idea
볼록한 좋은 덮개의 귀납 원리에 "$D_O$가 모든 차수에서 동형사상이다"를 넣는다. 이어 붙이는 걸음은 두 완전열을 쌍대 사상으로 잇고 다섯 보조정리를 쓴다.
:::

:::hint
$\sigma_U + \sigma_V = 1$이므로 $d\sigma_U = -d\sigma_V$이다. $d\sigma_U$를 $k$-형식 $w$의 오른쪽에서 왼쪽으로 옮기면 부호가 얼마나 붙는가?
:::

:::hint
유한차원 벡터공간의 완전열 $A \to B \to C$를 쌍대로 바꾼 $C^\vee \to B^\vee \to A^\vee$도 완전한가? $\operatorname{Ker}$ 위에서 $0$인 범함수를 상 위의 범함수로 읽은 다음 전체로 늘려 보라.
:::

:::proof
**(1).** (i) $\omega$를 $\omega + d\xi$로, $\eta$를 $\eta + d\zeta$로 바꾸자. $\zeta$의 받침은 콤팩트하다. $d\omega = 0$, $d\eta = 0$이므로
$$
\begin{aligned}
&d\xi \wedge \eta = d(\xi \wedge \eta), \\
&(\omega + d\xi) \wedge d\zeta \\
&\ = (-1)^k\,d\bigl((\omega + d\xi) \wedge \zeta\bigr)
\end{aligned}
$$
이고, 오른쪽에서 $d$를 붙인 형식의 받침은 [[abstract-manifold-with-boundary|받침의 규칙]] (5)의 (i)에 의해 콤팩트하다. $m \ge 1$이면 [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (2)에 의해 이들의 적분은 $0$이다. $m = 0$이면 이런 형식은 모두 $0$이다. $k < 0$이거나 $k > m$이면 양쪽이 $0$이다.

(ii) $\eta \in \Omega^{m-k}_c(O)$이면 $\omega \wedge j_*\eta$의 받침은 $O$에 포함되고 $O$에서 $\omega|_O \wedge \eta$이다. 다양체 위의 적분의 (2)의 (iii)을 쓴다.

(iii) $u = [w]$, $c = [h]_c$라 하자. 드람 코호몰로지의 마이어–비토리스 완전열의 (2)의 (i)에 의해 $\delta u$는 $W$에서 $d\sigma_V \wedge w$이고 $M - W$에서 $0$인 형식의 류이고, 콤팩트 받침의 것의 (2)의 (i)에 의해 $d_*c$는 $d\sigma_U \wedge h|_W$의 류이다. $w$는 $k$-형식이고 $d\sigma_U = -d\sigma_V$이므로
$$
\begin{aligned}
&\int_W w \wedge d\sigma_U \wedge h \\
&\ = (-1)^k \int_W d\sigma_U \wedge w \wedge h \\
&\ = (-1)^{k+1} \int_W d\sigma_V \wedge w \wedge h
\end{aligned}
$$
이다. 왼쪽은 $D_W(u)(d_*c)$이고, 마지막 적분은 $D_M(\delta u)(c)$이다. 양변에 $(-1)^{k+1}$을 곱한다.

**(2).** (쌍대의 완전성) $A \xrightarrow{f} B \xrightarrow{g} C$가 유한차원 실벡터공간의 $B$에서 완전한 열이면 $C^\vee \xrightarrow{g^\vee} B^\vee \xrightarrow{f^\vee} A^\vee$는 $B^\vee$에서 완전하다. 여기서 $f^\vee$, $g^\vee$는 [[dual-map|쌍대사상]]이다. $f^\vee \circ g^\vee = (g \circ f)^\vee = 0$이다. 거꾸로 $h \in B^\vee$가 $h \circ f = 0$을 만족하면 $h$는 $\operatorname{Ran} f = \operatorname{Ker} g$에서 $0$이므로 $g(y)$를 $h(y)$로 보내는 $\operatorname{Ran} g$ 위의 선형 범함수가 잘 정해진다. $\operatorname{Ran} g$의 기저를 $C$의 기저로 늘리고 더한 기저 벡터에서 값을 $0$으로 두면 $C$ 위의 범함수 $l$이 되고 $h = l \circ g$이다.

(귀납) 열린집합 $O \subseteq M$에 대하여 "모든 $k$에서 $H^k(O)$와 $H^k_c(O)$가 유한차원이고 $D_O : H^k(O) \to H^{m-k}_c(O)^\vee$가 동형사상이다"를 $\mathcal{P}(O)$라 하고 볼록한 좋은 덮개의 (4)를 쓴다.

(가) $\mathcal{P}(\emptyset)$은 참이다. $O$가 $\mathbb{R}^m$의 공집합이 아닌 볼록 열린집합과 미분동형이면 드람 코호몰로지의 (6)과 콤팩트 받침 코호몰로지의 (4)에 의해 $k \ne 0$에서 양쪽이 $\{0\}$이다. $k = 0$이면 $H^0(O)$는 $[1]$이 생성하고 $D_O[1]$은 $[\eta]_c$를 $\int_O \eta$로 보내는 범함수이다. 이것은 $1$차원 공간 $H^m_c(O)$의 $0$이 아닌 범함수이므로 그 쌍대공간의 기저이다.

(나) $\mathcal{P}(U)$, $\mathcal{P}(V)$, $\mathcal{P}(W)$가 참이고 $W = U \cap V$라 하자. $U \cup V$를 $X$로 쓴다. 두 마이어–비토리스 완전열의 (7)의 (i)과 (4)의 (i)에 의해 $H^k(X)$와 $H^k_c(X)$는 유한차원이다. $k$를 고정하고 $l = m - k$라 하자. 윗줄에는 드람 코호몰로지의 완전열의 다섯 항
$$
\begin{aligned}
&H^{k-1}(U) \oplus H^{k-1}(V) \\
&\ \xrightarrow{s} H^{k-1}(W) \xrightarrow{\delta} H^k(X) \\
&\ \xrightarrow{r} H^k(U) \oplus H^k(V) \\
&\ \xrightarrow{s} H^k(W)
\end{aligned}
$$
을, 아랫줄에는 콤팩트 받침의 완전열의 쌍대
$$
\begin{aligned}
&H^{l+1}_c(U)^\vee \oplus H^{l+1}_c(V)^\vee \\
&\ \xrightarrow{\iota^\vee} H^{l+1}_c(W)^\vee \xrightarrow{d_*^\vee} H^l_c(X)^\vee \\
&\ \xrightarrow{\Sigma^\vee} H^l_c(U)^\vee \oplus H^l_c(V)^\vee \\
&\ \xrightarrow{\iota^\vee} H^l_c(W)^\vee
\end{aligned}
$$
를 둔다. $(A \oplus B)^\vee$의 원소 $h$를 $(h(\cdot, 0), h(0, \cdot))$로 보아 $A^\vee \oplus B^\vee$로 쓴 것이다. 아랫줄은 위에서 보인 쌍대의 완전성에 의해 완전하다. 세로에는 차례로 $D_U \oplus D_V$, $D_W$, $D_X$, $D_U \oplus D_V$, $D_W$를 둔다.

첫째와 넷째 네모는 바뀐다. $c \in H^{l+1}_c(W)$나 $H^l_c(W)$에서 (1)의 (ii)에 의해
$$
\begin{aligned}
&\iota^\vee(D_Ua, D_Vb)(c) \\
&\ = D_U(a)(c) - D_V(b)(c) \\
&\ = D_W(a|_W - b|_W)(c)
\end{aligned}
$$
이기 때문이다. 셋째 네모도 바뀐다. $u \in H^k(X)$이면 $\Sigma^\vee(D_Xu)$는 $(a, b)$를 $D_X(u)(a + b) = D_U(u|_U)(a) + D_V(u|_V)(b)$로 보낸다. 둘째 네모에서는 $H^{k-1}(W)$에 (1)의 (iii)을 쓰면 $D_X \circ \delta = (-1)^k\,d_*^\vee \circ D_W$이다. 첫째와 둘째 세로 사상을 모두 $(-1)^k$배 하면 네 네모가 모두 바뀐다. 가정에 의해 $D_X$를 뺀 네 세로 사상은 동형사상이므로 [[five-lemma|다섯 보조정리]]의 (3)에 의해 $D_X$는 동형사상이다.

그러므로 $\mathcal{P}(M)$이 참이고, 차원의 등식은 쌍대공간의 (3)이다.

**(3).** 콤팩트한 $M$은 볼록한 좋은 덮개의 (2)에 의해 (2)의 가정을 만족하고 $H^k_c(M) = H^k(M)$이다. (i) 차원은 (2)이다. $[\omega] \ne 0$이면 $D_M[\omega] \ne 0$이므로 $\int_M \omega \wedge \eta \ne 0$인 닫힌 $\eta$가 있고, 상수배하면 된다. (ii) $m$이 홀수이면 $(-1)^{m-k} = -(-1)^k$이므로 $k$와 $m - k$의 항이 짝지어 지워진다. (iii) $n = 2r + 1$, $b = b_n$이라 하고 $b \ge 1$이라 하자. $H^n(M)$의 기저 $c_1, \dots, c_b$와 그 대표 $\omega_i$를 잡고 $A_{ij} = \int_M \omega_i \wedge \omega_j$라 하자. $n$이 홀수이므로 $\omega_i \wedge \omega_j = -\,\omega_j \wedge \omega_i$이고 $A$는 반대칭행렬이다. $x \in \mathbb{R}^b$가 $x^TA = 0$을 만족하면 $D_M(\sum_i x_ic_i) = 0$이므로 $x = 0$이다. 그래서 $A$는 가역이다. [[determinant-of-transpose|전치행렬의 행렬식]]은 같으므로 $\det A = \det(-A) = (-1)^b\det A$이고 $\det A \ne 0$이므로 $b$는 짝수이다.

**(4).** (2)에 의해 $H^m(M) \cong H^0_c(M)^\vee$이고 콤팩트 받침 코호몰로지의 (1)의 (ii)에 의해 $H^0_c(M) = \{0\}$이다.

**(5).** $b_0 = 1$이고 (3)의 (i)에 의해 $b_3 = b_0 = 1$, $b_2 = b_1 = 0$이다.
:::

## 예시와 반례

:::example[원환면의 쌍]
[[de-rham-cohomology-of-spheres|원환면]] $(\mathbb{S}^1)^2$에서 $H^1$의 기저 $[\lambda_1]$, $[\lambda_2]$에 대한 행렬 $A_{ij} = \int \lambda_i \wedge \lambda_j$는
$$
4\pi^2 \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
$$
입니다. $\int_{\mathbb{S}^1} \lambda = 2\pi$이고 곱 위의 적분은 적분의 곱이기 때문입니다. 대각 성분이 $0$이어서 한 류의 짝은 늘 다른 류입니다. (3)의 (iii)은 이 모양이 $m = 2$인 모든 콤팩트 다양체에서 되풀이된다고 말합니다.
:::

:::example[원기둥]
$\mathbb{S}^1 \times \mathbb{R}$의 드람 코호몰로지는 차수 $0$, $1$에서, 콤팩트 받침 코호몰로지는 차수 $2$, $1$에서 $1$차원입니다. (2)의 짝짓기 그대로입니다. 차원만 보아도 $H^k$끼리는 짝이 맞지 않습니다. $H^0$은 $1$차원이고 $H^2$는 $\{0\}$입니다.
:::

:::counterexample[방향이 없을 때]
클라인 병은 콤팩트한 $2$차원 다양체이고 [[cohomology-of-a-finite-quotient|그 코호몰로지]]의 차원은 $1, 1, 0$입니다. $b_0 \ne b_2$이고 $b_1$은 홀수입니다. 방향을 줄 수 있다는 가정은 (3)에서 없앨 수 없습니다.
:::

:::counterexample[유한한 덮개가 없을 때]
자연수마다 점 하나씩을 모은 $0$차원 다양체 $\mathbb{N}$에서 $H^0$은 모든 수열의 공간이고 $H^0_c$는 유한 개의 항만 $0$이 아닌 수열의 공간입니다. 둘 다 유한차원이 아니므로 (2)의 앞부분은 성립하지 않습니다. 쌍대 사상은 수열 $(a_i)$를 $(x_i)$에서의 값이 $\sum a_ix_i$인 범함수로 보내고, 이 경우에는 그래도 동형사상입니다. 두 공간의 크기가 다르므로 진술에서 쌍대를 붙이는 쪽이 $H_c$라는 것을 지켜야 합니다.
:::

## 확인 질문

:::check[(2)의 증명에서 유한차원이라는 것은 어디에 쓰였는가?]
콤팩트 받침 쪽의 완전열을 쌍대로 바꾼 것이 완전하다는 데에 쓰였습니다. 부분공간 위의 범함수를 전체로 늘릴 때 기저를 늘렸기 때문입니다. 그래서 $\mathcal{P}(O)$에 유한차원이라는 말을 넣어 귀납으로 함께 옮겼습니다.
:::

:::check[$M$이 콤팩트하고 방향이 있으며 연결인 $1$차원 다양체이면 $H^1(M)$의 차원은 얼마인가? $M \ne \emptyset$이라 하자.]
$b_1 = b_0 = 1$입니다. 원의 계산과 맞습니다. 이 답에는 그런 다양체가 원과 미분동형이라는 분류가 쓰이지 않습니다.
:::
