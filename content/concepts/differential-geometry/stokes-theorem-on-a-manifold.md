---
title: 다양체 위의 스토크스 정리
title_en: "Stokes' Theorem on a Smooth Manifold"
aliases: ["다양체의 스토크스 정리", "경계가 있는 다양체의 스토크스 정리", "다양체 위의 부분적분", "Stokes theorem on manifolds", "no-retraction theorem for manifolds"]
kind: theorem
field: differential-geometry
msc: ["58C35", "58A10", "57R99"]
level: grad
summary: "방향이 있는 다양체에서 받침이 콤팩트한 형식의 외미분을 적분한 값이 경계에서 형식을 적분한 값과 같음을 증명한다. 단위분할로 반공간의 경우로 줄이고 한 좌표씩 적분해 경계의 부호까지 맞춘 뒤, 부분적분 공식과 경계로의 수축사상이 없다는 것, 닫힌 형식의 적분이 호모토피로 바뀌지 않는다는 것을 얻는다."
requires: [integral-of-a-form-on-a-manifold, abstract-manifold-with-boundary, abstract-oriented-manifold, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, smooth-partition-of-unity-on-a-manifold, stokes-theorem-on-a-box, smooth-bump-functions]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Stokes' Theorem, 10-integration.tex:660–917; Integrals on manifolds, 10-integration.tex:519–525"
    checked: original
    note: "정리 667–674행, 증명 749–829행, 경계가 없는 경우 679–686행, 닫힌 형식 688–695행이다. 출처의 반공간은 마지막 좌표가 0 이상인 쪽이므로 부호의 계산은 첫 좌표에 맞추어 다시 했다. (3)의 구간 자신인 경우는 519–525행의 예이다. (6)은 902–905행의 정리를 ℝⁿ의 부분다양체에서 방향이 있는 콤팩트 다양체로 넓힌 것이고 증명의 생각은 그 연습문제의 것이며, 예시 '원판으로 늘릴 수 없는 사상'도 892–917행과 같은 발상이다. 반례 '받침이 콤팩트하지 않으면'은 737–747행과 같은 예이고, 예시 '고리와 각도 형식'은 846–874행의 것에서 반지름을 일반으로 바꾼 것이다."
  - ref: chua-differential-geometry
    loc: "Stokes Theorem, dg.tex:3102–3185"
    checked: original
    note: "반공간에서 먼저 증명하고 차트와 단위분할로 옮긴다. 여기서는 형식을 먼저 단위분할로 나눈 뒤 반공간으로 옮겼다."
  - ref: sadun-differential-forms
    loc: "2장 Stokes' Theorem, 2절 Theorem 2.1, p.14–15; Exercise 3과 9, p.16"
    checked: original
    note: "콤팩트 다양체의 스토크스 정리와, 호모토픽한 두 사상으로 당긴 닫힌 형식의 적분이 같다는 Exercise 9이다. 뒤의 것이 (7)과 같은 주장이고, 여기서는 매끄러운 호모토피를 가정한다. 곡선의 경우를 미적분의 기본정리와 잇는 Exercise 3은 (3)과 같은 발상이다. p.15의 반직선의 예는 반례 '받침이 콤팩트하지 않으면'과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
경계가 있는 다양체, 경계 $\operatorname{bdry} M$, 포함사상 $j : \operatorname{bdry} M \to M$, $\Omega^k_c(M)$은 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 것이고, 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 것이다. $M$은 방향이 있는 $m$차원 다양체이고 $m \ge 1$이며 경계가 있어도 된다. $\operatorname{bdry} M$에는 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 (4)의 경계의 방향, 곧 바깥쪽 벡터를 맨 앞에 두는 방향을 준다. $\operatorname{bdry} M = \emptyset$이면 그 위의 적분은 $0$이다.

다음이 성립한다.

1. (**스토크스 정리**) $\omega \in \Omega^{m-1}_c(M)$이면
   $$
   \int_M d\omega = \int_{\operatorname{bdry} M} j^*\omega
   $$
   이다.
2. (경계가 없으면) $\operatorname{bdry} M = \emptyset$이고 $\omega \in \Omega^{m-1}_c(M)$이면 $\int_M d\omega = 0$이다.
3. (곡선) $a < b$이고 $c : [a, b] \to N$이 다양체 $N$의 매끄러운 곡선이며 $f \in C^\infty(N)$이면, $[a, b]$의 표준 방향에 대하여
   $$
   \int_{[a,b]} c^*df = f(c(b)) - f(c(a))
   $$
   이다.
4. (부분적분) $k, l \ge 0$이고 $k + l = m - 1$이라 하자. $\omega \in \Omega^k(M)$, $\eta \in \Omega^l(M)$ 가운데 하나의 받침이 콤팩트하면
   $$
   \begin{aligned}
   &\int_M d\omega \wedge \eta \\
   &\ = \int_{\operatorname{bdry} M} j^*(\omega \wedge \eta) \\
   &\quad + (-1)^{k+1}\int_M \omega \wedge d\eta
   \end{aligned}
   $$
   이다.
5. (닫힌 형식) $M$이 콤팩트하고 $F : M \to N$이 다양체로 가는 매끄러운 사상이며 $\omega \in \Omega^{m-1}(N)$이 $d\omega = 0$을 만족하면
   $$
   \int_{\operatorname{bdry} M} (F \circ j)^*\omega = 0
   $$
   이다.
6. (경계로의 수축사상은 없다) $M$이 콤팩트하고 $\operatorname{bdry} M \ne \emptyset$이면, $r \circ j$가 $\operatorname{bdry} M$의 항등사상인 매끄러운 사상 $r : M \to \operatorname{bdry} M$은 없다.
7. (호모토피) $K$가 콤팩트하고 방향이 있으며 경계가 없는 $k$차원 다양체이고 $H : [0, 1] \times K \to N$이 다양체로 가는 매끄러운 사상이며 $f_t(q) = H(t, q)$라 하자. $\omega \in \Omega^k(N)$이 $d\omega = 0$을 만족하면
   $$
   \int_K f_0^*\omega = \int_K f_1^*\omega
   $$
   이다.
:::

:::english
Let $M$ be an oriented $m$-manifold, $m \ge 1$, possibly with boundary; $\operatorname{bdry} M$ carries the boundary orientation, outward vector first.

1. (**Stokes' theorem**) If $\omega \in \Omega^{m-1}_c(M)$, then $\int_M d\omega = \int_{\operatorname{bdry} M} j^*\omega$.
2. (No boundary) If $\operatorname{bdry} M = \emptyset$, then $\int_M d\omega = 0$ for $\omega \in \Omega^{m-1}_c(M)$.
3. (Curves) $\int_{[a,b]} c^*df = f(c(b)) - f(c(a))$.
4. (Integration by parts) If $\omega \in \Omega^k(M)$, $\eta \in \Omega^l(M)$, $k + l = m - 1$ and one of them has compact support, then $\int_M d\omega \wedge \eta = \int_{\operatorname{bdry} M} j^*(\omega \wedge \eta) + (-1)^{k+1}\int_M \omega \wedge d\eta$.
5. (Closed forms) If $M$ is compact, $F : M \to N$ is smooth and $\omega \in \Omega^{m-1}(N)$ is closed, then $\int_{\operatorname{bdry} M} (F \circ j)^*\omega = 0$.
6. (No retraction) If $M$ is compact with nonempty boundary, no smooth map $M \to \operatorname{bdry} M$ is the identity on $\operatorname{bdry} M$.
7. (Homotopy) If $K$ is compact, oriented and without boundary and $H : [0, 1] \times K \to N$ is smooth, then $\int_K f_0^*\omega = \int_K f_1^*\omega$ for every closed $\omega \in \Omega^k(N)$.
:::

## 직관

$1$차원에서 이 정리는 미적분학의 기본정리입니다. 도함수를 적분하면 안쪽의 값은 모두 지워지고 끝점의 값만 남습니다. 높은 차원에서도 같습니다. $d\omega$의 각 항은 계수를 한 좌표로 미분한 것이므로 그 좌표로 먼저 적분하면 끝의 값만 남습니다. 받침이 콤팩트하므로 먼 곳의 값은 $0$이고, 반공간의 경계 $u_1 = 0$에서의 값만 남습니다.

부호도 이 계산이 정합니다. $u_1$이 $0$부터 커지는 쪽으로 적분하므로 경계의 값에는 $-$가 붙습니다. 한편 반공간에서 바깥쪽은 $u_1$이 작아지는 쪽이므로 바깥쪽 벡터를 앞에 두는 방향은 $(u_2, \dots, u_m)$의 표준 방향의 반대입니다. 두 $-$가 맞아떨어져 정리에 부호가 나타나지 않습니다. 경계의 방향을 이렇게 정한 까닭입니다.

## 증명

:::idea
단위분할로 형식의 받침을 차트 하나에 넣고, 차트로 $\mathbb{R}^m$이나 반공간에 옮긴다. 받침을 담는 상자에서 한 좌표씩 적분한다. (6)은 경계의 부피형식을 수축사상으로 당긴 형식에, (7)은 원기둥 $[0, 1] \times K$에 정리를 쓴다.
:::

:::hint
$M = [0, \infty)$이고 $\omega = f$일 때 양변을 적어 보라. $0$의 방향은 무엇인가?
:::

:::hint
(6)에서 $r$이 있다고 하자. $\mu$가 $\operatorname{bdry} M$의 부피형식이면 $d(r^*\mu)$는 무엇인가? $j^*(r^*\mu)$는 무엇인가?
:::

:::proof
**(1) 차트 하나로 줄이기.** $\operatorname{supp} \omega$의 점마다 부호가 상수인 차트가 있으므로, [[smooth-partition-of-unity-on-a-manifold|단위분할]]의 (2)의 (i)에 의해 받침이 각각 그런 차트의 정의역 하나에 드는 단위분할 $(\rho_k)$가 있고, $\operatorname{supp} \omega$와 만나는 받침은 유한 개이다. $\omega$는 $\rho_k\omega$의 유한합이고 양변은 $\omega$에 대해 선형이므로, $\operatorname{supp} \omega \subseteq U$이고 $(U, x)$의 부호가 상수 $\varepsilon$이라 해도 된다.

$X$를 $x(U)$가 $\mathbb{R}^m$의 열린집합이면 $\mathbb{R}^m$, 아니면 $\mathbb{H}^m$이라 하고 표준 방향을 준다. $x(U)$는 $X$의 열린집합이다. 경계가 있는 다양체의 (5)의 (ii)에 의해 $(x^{-1})^*\omega$를 $0$으로 늘린 $\zeta \in \Omega^{m-1}_c(X)$가 있다. $x : U \to x(U)$는 부호가 $\varepsilon$인 미분동형이므로 다양체 위의 적분의 (2)의 (ii)와 (iii)에 의해 $\int_M d\omega = \varepsilon\int_X d\zeta$이다. 바깥쪽 벡터는 바깥쪽 벡터로 가므로 경계로 제한한 것도 경계의 방향에 대해 부호가 $\varepsilon$인 미분동형이고, $\int_{\operatorname{bdry} M} j^*\omega = \varepsilon\int_{\operatorname{bdry} X} j^*\zeta$이다. 그래서 $M = X$인 경우만 보이면 된다.

**(1) 반공간과 $\mathbb{R}^m$.** $X$에서
$$
\begin{aligned}
\zeta = \sum_{i=1}^{m} &(-1)^{i-1} b_i \\
&du_1 \wedge \dots \wedge \widehat{du_i} \wedge \dots \wedge du_m
\end{aligned}
$$
으로 쓴다. $m = 1$이면 $\zeta = b_1$이다. $du_i$를 제자리로 옮기면 $(-1)^{i-1}$이 지워지므로
$$
d\zeta = \Bigl(\sum_{i=1}^{m} \partial_ib_i\Bigr)\,du_1 \wedge \dots \wedge du_m
$$
이다. $R > 0$을 크게 잡아 $\operatorname{supp} \zeta \subseteq (-R, R)^m$이게 하고, $X = \mathbb{R}^m$이면 $T = [-R, R]^m$, $X = \mathbb{H}^m$이면 $T = [0, R] \times [-R, R]^{m-1}$이라 하자. 포함사상 $T \to X$ 하나에 다양체 위의 적분의 (4)를 쓰면
$$
\int_X d\zeta = \sum_{i=1}^{m} \int_T \partial_ib_i
$$
이다. [[smooth-bump-functions|매끄러운 범프 함수]]의 (5)에 의해 $b_i|_T$는 $\mathbb{R}^m$ 위의 매끄러운 함수로 늘어난다. $T$의 점에서 그 편도함수는 안쪽에서 온 극한이므로 $\partial_ib_i$와 같다. [[stokes-theorem-on-a-box|상자 위의 스토크스 정리]]의 (1)의 (ii)에 의해 $\int_T \partial_ib_i$는 $i$번째 좌표의 두 끝 면에서의 $b_i$의 값의 차를 적분한 것이다. $b_i$는 좌표 가운데 하나가 $R$이나 $-R$인 점에서 $0$이므로, $X = \mathbb{R}^m$이면 모두 $0$이고 경계도 없어 (1)이 성립한다. $X = \mathbb{H}^m$이면 $i = 1$이고 $u_1 = 0$인 면만 남아
$$
\int_X d\zeta = -\int_{[-R,R]^{m-1}} b_1(0, v)\,dv
$$
이고, $m = 1$이면 오른쪽은 $-b_1(0)$이다.

경계에서는 $j^*du_1 = 0$이므로 $j^*\zeta = (b_1 \circ j)\,du_2 \wedge \dots \wedge du_m$이다. 방향의 (4)의 (i)에 의해 경계의 차트 $(u_2, \dots, u_m)$의 부호는 $-1$이다. 그래서 $\int_{\operatorname{bdry} X} j^*\zeta$도 같은 값이다. $m = 1$이면 점 $0$의 방향이 $-1$이므로 $-b_1(0)$이다.

**(2), (3).** (2)는 (1)의 특별한 경우이다. (3)은 $M = [a, b]$, $\omega = f \circ c$로 둔 것이다. $d(f \circ c) = c^*df$이고 경계의 방향은 $b$에서 $1$, $a$에서 $-1$이다.

**(4).** $\omega \wedge \eta \in \Omega^{m-1}_c(M)$이고 [[exterior-derivative-on-a-manifold|다양체의 외미분]]의 (다)에 의해 $d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\,\omega \wedge d\eta$이다. 오른쪽의 두 항의 받침도 콤팩트하므로 (1)을 쓰고 옮긴다.

**(5).** $F^*\omega \in \Omega^{m-1}_c(M)$이고 $d(F^*\omega) = F^*d\omega = 0$이다.

**(6).** $\operatorname{bdry} M$은 콤팩트 공간의 닫힌집합이므로 콤팩트하고, 방향의 (2)의 (ii)에 의해 양의 부피형식 $\mu \in \Omega^{m-1}(\operatorname{bdry} M)$이 있다. 적분의 (2)의 (iv)에 의해 $\int_{\operatorname{bdry} M} \mu > 0$이다. $r$이 있다고 하자. $\operatorname{bdry} M$의 차원이 $m - 1$이므로 $d\mu = 0$이고, (5)를 $F = r$, $\omega = \mu$에 쓰면 $\int_{\operatorname{bdry} M} (r \circ j)^*\mu = 0$이다. 그런데 $(r \circ j)^*\mu = \mu$이므로 모순이다.

**(7).** $[0, 1] \times K$는 콤팩트하고 경계가 있는 $k + 1$차원 다양체이다. (5)를 $F = H$에 쓰면 경계 위의 적분이 $0$이다. 방향의 (5)에 의해 경계의 방향은 $\{1\} \times K$에서 $K$의 방향, $\{0\} \times K$에서 그 반대이므로 이 적분은 $\int_K f_1^*\omega - \int_K f_0^*\omega$이다.
:::

## 예시와 반례

:::example[고리와 각도 형식]
$0 < a < b$이고 $M = \{u \in \mathbb{R}^2 : a \le \lVert u \rVert \le b\}$라 합시다. $\omega = \dfrac{x\,dy - y\,dx}{x^2 + y^2}$는 $d\omega = 0$을 만족합니다. 경계의 방향은 바깥 원에서 시계 반대 방향, 안쪽 원에서 시계 방향입니다. 안쪽 원에서는 바깥쪽 벡터가 원점을 향하기 때문입니다. 두 원에서의 적분은 $2\pi$와 $-2\pi$이고 합은 (1)이 말하는 대로 $0$입니다.
:::

:::example[원판으로 늘릴 수 없는 사상]
$M = C(0, 1) \subseteq \mathbb{R}^{n+1}$이고 경계가 $\mathbb{S}^n$일 때 (6)을 쓰면, 닫힌 공에서 구면으로 가면서 구면의 점을 모두 제자리에 두는 매끄러운 사상은 없습니다. $n = 0$이면 $[-1, 1]$에서 두 점 $\{-1, 1\}$로 가는 매끄러운 사상이 두 점을 제자리에 둘 수 없다는 말입니다. 구간이 연결이므로 당연합니다. (6)은 이 당연한 말을 모든 차원으로 옮긴 것입니다.
:::

:::counterexample[받침이 콤팩트하지 않으면]
$M = (0, 1)$은 경계가 없는 $1$차원 다양체입니다. $f(t) = t$이면 $df = dt$를 $(0, 1)$에서 보통의 뜻으로 적분한 값은 $1$이고, 경계 위의 적분은 $0$입니다. $f$의 받침이 콤팩트하지 않아서 (2)를 쓸 수 없습니다. $[0, 1]$로 바꾸면 경계의 값 $f(1) - f(0) = 1$이 나타납니다.
:::

## 확인 질문

:::check[$M$이 콤팩트하고 방향이 있으며 경계가 없고 $m \ge 1$이라 하자. $f, h \in C^\infty(M)$이고 $\omega \in \Omega^{m-1}(M)$이 $d\omega = 0$이면 $\int_M f\,dh \wedge \omega$와 $\int_M h\,df \wedge \omega$의 관계는?]
부호가 반대입니다. $d(fh\omega) = h\,df \wedge \omega + f\,dh \wedge \omega$이고 (2)에 의해 그 적분은 $0$입니다.
:::

:::check[(7)에서 $K$의 경계가 비어 있지 않으면 무엇이 달라지는가?]
$[0, 1] \times K$에는 $\{0, 1\} \times K$와 $[0, 1] \times \operatorname{bdry} K$가 만나는 모서리가 생기고, 적분에도 옆면의 몫이 더 나타납니다. $K = [0, 1]$이고 $f_t(q) = tq$, $\omega = dx$이면 두 적분은 $0$과 $1$로 다릅니다.
:::
