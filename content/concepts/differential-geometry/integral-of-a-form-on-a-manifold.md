---
title: 다양체 위의 적분
title_en: "Integration of Forms on a Smooth Manifold"
aliases: ["형식의 다양체 위의 적분", "최고차 형식의 적분", "방향이 있는 다양체의 적분", "integral of a top-degree form", "integration on oriented manifolds", "Fubini theorem for forms"]
kind: theorem
field: differential-geometry
msc: ["58C35", "58A10", "26B15"]
level: grad
summary: "방향이 있는 다양체에서 받침이 콤팩트한 최고차 형식의 적분을 단위분할과 차트로 정의하고, 차트와 단위분할을 바꾸어도 값이 같음을 변수 바꾸기로 증명한다. 방향을 지키는 미분동형에 불변임을 보이고, 상자에서 오는 매개화 몇 개로 다양체를 덮어 계산하는 법과 곱 위의 적분 공식을 얻는다."
requires: [abstract-manifold-with-boundary, abstract-oriented-manifold, differential-form-on-a-manifold, smooth-partition-of-unity-on-a-manifold, smooth-map-on-a-subset, integral-on-an-open-set, change-of-variables-on-open-sets, iterated-integrals-on-open-sets, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, jordan-measurable-set, set-of-content-zero, image-of-content-zero-under-c1-map, closed-box-in-rn, riemann-integral-on-a-box-in-low-dimensions, orientation-of-a-vector-space]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Integrals on manifolds; Stokes' Theorem, 10-integration.tex:368–544, 831–834"
    checked: original
    note: "차트 하나에서의 적분 374–384행, 0차원의 적분 390–396행, 차트에 따르지 않음 401–418행, 단위분할에 따르지 않음 438–466행, 방향을 지키는 미분동형에 대한 불변 469–502행이다. 출처는 양의 차트로 정의하고 반공간의 경우는 388행의 여백에 같은 말이 성립한다고 적는다. 음의 차트에 부호를 곱하는 방법은 430행에 말로 있고, 여기서는 그것을 정의로 삼아 경계를 뺀 열린집합에서 적분한다. 곱 위의 적분은 527–544행의 연습문제이다. 예시 '원 위의 적분'의 형식은 831–834행의 것과 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "Integration, dg.tex:2847–2953"
    checked: original
    note: "적분을 정의하는 곳이다. 여러 매개화로 나누어 계산하는 (4)에 해당하는 정리가 2929–2947행에 있고, 2949–2953행의 증명은 단위분할로 차트 하나의 경우로 줄이는 몇 줄이다."
  - ref: sadun-differential-forms
    loc: "1장 Forms on Rn, 6절 Integration on oriented manifolds, p.10–11"
    checked: original
    note: "차트와 단위분할로 적분을 정의하고 0차원에서 점의 부호를 쓴다. 차트에 따르지 않음은 Exercise 9이고, 예시 '원 위의 적분'은 Exercise 10과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
경계가 있는 다양체, 받침, $\Omega^m_c(M)$은 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]], 방향과 차트의 부호 $s_x$는 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 것이다. $\mathbb{R}^m$의 열린집합 위의 절대적분가능과 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], 콤팩트하고 조르당 가측인 집합 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $M$은 방향 $o$가 있는 $m$차원 다양체이고 경계가 있어도 된다.

**차트로 읽은 함수.** $m \ge 1$이고 $(U, x)$가 $M$의 차트이며 $\omega \in \Omega^m(M)$이라 하자. $U$에서 $\omega = a\,dx_1 \wedge \dots \wedge dx_m$일 때
$$
\omega^x = (s_x\,a) \circ x^{-1} : x(U) \to \mathbb{R}
$$
로 쓴다. $U^\circ = U - \operatorname{bdry} M$으로 쓰면 $x(U^\circ)$는 $\mathbb{R}^m$의 열린집합이다.

**적분.** $\omega \in \Omega^m_c(M)$이라 하자. $m = 0$이면 $\operatorname{supp} \omega$는 유한집합이고
$$
\int_M \omega = \sum_{p \in \operatorname{supp} \omega} o_p\,\omega(p)
$$
로 둔다. $m \ge 1$이면 차트 $(U_1, x_1), \dots, (U_q, x_q)$와, $\operatorname{supp} \chi_i \subseteq U_i$이고 $\operatorname{supp} \omega$의 모든 점에서 $\chi_1 + \dots + \chi_q = 1$인 $\chi_1, \dots, \chi_q \in C^\infty(M)$을 잡아
$$
\int_M \omega = \sum_{i=1}^{q} \int_{x_i(U_i^\circ)} (\chi_i\omega)^{x_i}(u)\,du
$$
로 두고 $\omega$의 $M$ 위의 **적분**이라 한다.

다음이 성립한다.

1. (잘 정해진다) $m \ge 1$이고 $\omega \in \Omega^m_c(M)$이라 하자.
   - (i) $\operatorname{supp} \omega \subseteq U$인 차트 $(U, x)$에서 $\omega^x$는 $x(U^\circ)$에서 절대적분가능하고, $\int_{x(U^\circ)} \omega^x$는 그런 차트 $(U, x)$에 따르지 않는다.
   - (ii) 정의에서 말한 차트와 $\chi_i$는 늘 있고, 정의의 합은 그 선택에 따르지 않는다. 특히 $\operatorname{supp} \omega \subseteq U$이면 $\int_M \omega = \int_{x(U^\circ)} \omega^x$이다.
2. (성질) $\omega, \eta \in \Omega^m_c(M)$이라 하자.
   - (i) 적분은 선형이고, $M$의 방향을 반대로 바꾸면 적분의 부호가 바뀐다.
   - (ii) $F : N \to M$이 방향이 있는 다양체 사이의 미분동형이면, $F$가 방향을 지킬 때 $\int_N F^*\omega = \int_M \omega$이고 뒤집을 때 $\int_N F^*\omega = -\int_M \omega$이다.
   - (iii) $O \subseteq M$이 $\operatorname{supp} \omega$를 포함하는 열린집합이면 $\int_O \omega|_O = \int_M \omega$이다. $M$이 서로소인 열린집합 $M_1$, $M_2$의 합집합이면 $\int_M \omega = \int_{M_1} \omega|_{M_1} + \int_{M_2} \omega|_{M_2}$이다.
   - (iv) 모든 점에서 $\omega$가 양의 기저에 $0$ 이상의 값을 주면($m = 0$이면 $o_p\,\omega(p) \ge 0$이면) $\int_M \omega \ge 0$이고, 등호는 정확히 $\omega = 0$일 때 성립한다. 따라서 $M$이 공집합이 아닌 콤팩트 다양체이면 양의 부피형식의 적분은 양수이다.
3. (유클리드 공간) $m \ge 1$이고 $P \subseteq \mathbb{R}^m$이 열린집합이며 표준 방향을 준다고 하자.
   - (i) $f \in C^\infty(P)$의 받침이 콤팩트하면 $\int_P f\,dx_1 \wedge \dots \wedge dx_m = \int_P f$이다.
   - (ii) $g \in C^\infty(P)$가 $g(p) = 0$인 모든 $p$에서 $d_pg \ne 0$이고 $P_+ = \{g \ge 0\}$이 콤팩트하면, $P_+$는 조르당 가측이고 $f \in C^\infty(P_+)$이면 $\int_{P_+} f\,dx_1 \wedge \dots \wedge dx_m = \int_{P_+} f$이다. 특히 $a < b$이면 $\int_{[a,b]} f\,dt = \int_a^b f(t)\,dt$이다.
4. (상자로 나누어 계산하기) $m \ge 1$, $\omega \in \Omega^m_c(M)$이고 $T_1, \dots, T_q \subseteq \mathbb{R}^m$이 비퇴화 [[closed-box-in-rn|닫힌 상자]]이며 $c_i : T_i \to M$이 다음을 만족한다고 하자.
   - $c_i$는 연속이고, $M$의 모든 차트 $(U, x)$에서 $x \circ c_i : c_i^{-1}(U) \to \mathbb{R}^m$은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]이다.
   - $c_i$는 $\operatorname{Int} T_i$에서 단사이고, 모든 $u \in \operatorname{Int} T_i$에서 $d_uc_i$는 동형사상이다.
   - $c_1(\operatorname{Int} T_1), \dots, c_q(\operatorname{Int} T_q)$는 둘씩 서로소이고 $\operatorname{supp} \omega \subseteq c_1(T_1) \cup \dots \cup c_q(T_q)$이다.

   $\mathbb{R}^m$의 표준 방향에 대한 $d_uc_i$의 [[orientation-of-a-vector-space|부호]]는 $\operatorname{Int} T_i$에서 상수 $\varepsilon_i$이고, $u \in \operatorname{Int} T_i$에서의 값이
   $$
   \begin{aligned}
   h_i(u) = \omega_{c_i(u)}\bigl(&d_uc_i(e_1), \\
   &\dots, d_uc_i(e_m)\bigr)
   \end{aligned}
   $$
   인 함수는 $T_i$ 위의 연속함수로 늘어나며, 그것도 $h_i$로 쓰면
   $$
   \int_M \omega = \sum_{i=1}^{q} \varepsilon_i \int_{T_i} h_i
   $$
   이다.
5. (곱 위의 적분) $K$가 방향이 있고 경계가 없는 $k$차원 다양체이고 $M \times K$에 곱의 방향을 주며 $\pi$, $\rho$가 두 사영이라 하자. $\omega \in \Omega^m_c(M)$이고 $\eta \in \Omega^k_c(K)$이면 $\pi^*\omega \wedge \rho^*\eta \in \Omega^{m+k}_c(M \times K)$이고
   $$
   \int_{M \times K} \pi^*\omega \wedge \rho^*\eta = \int_M \omega \cdot \int_K \eta
   $$
   이다.
:::

:::english
Let $M$ be an oriented $m$-manifold, possibly with boundary. In a chart where $\omega = a\,dx_1 \wedge \dots \wedge dx_m$ put $\omega^x = (s_xa) \circ x^{-1}$ and $U^\circ = U - \operatorname{bdry} M$. The **integral** of $\omega \in \Omega^m_c(M)$ is $\sum_i \int_{x_i(U_i^\circ)} (\chi_i\omega)^{x_i}$, where $\operatorname{supp} \chi_i \subseteq U_i$ and $\sum_i \chi_i = 1$ on $\operatorname{supp} \omega$. For $m = 0$ it is the signed sum of values.

1. (Well defined) The integral depends neither on the charts nor on the functions $\chi_i$.
2. (Properties) It is linear, changes sign with the orientation, is invariant under orientation-preserving diffeomorphisms and additive over disjoint open pieces. A form that is nonnegative on positive bases has nonnegative integral, which is zero only for $\omega = 0$.
3. (Euclidean space) On an open subset of $\mathbb{R}^m$, and on a compact $\{g \ge 0\}$ there, it is the usual integral of the coefficient.
4. (Computation by boxes) If smooth maps $c_i$ from closed boxes are injective with invertible differential on the interiors, have disjoint images of interiors and cover $\operatorname{supp} \omega$, then $\int_M \omega = \sum_i \varepsilon_i \int_{T_i} h_i$, with $h_i$ the coefficient of the pullback and $\varepsilon_i$ the sign of $c_i$.
5. (Products) $\int_{M \times K} \pi^*\omega \wedge \rho^*\eta = \int_M \omega \cdot \int_K \eta$.
:::

## 직관

함수를 다양체 위에서 적분하려고 하면 좌표를 바꿀 때 야코비 행렬식의 절댓값이 끼어들어 값이 달라집니다. 최고차 형식의 계수는 좌표를 바꿀 때 스스로 야코비 행렬식만큼 바뀌므로 그 인수를 미리 갖고 있습니다. 남는 차이는 부호 하나이고, 방향이 그것을 정합니다. 그래서 차트의 부호 $s_x$를 계수에 곱해 두면 어느 차트로 읽어도 같은 적분이 됩니다.

단위분할은 정의와 증명에 쓰는 도구이고, 실제 계산에 쓰기에는 불편합니다. 계산할 때에는 다양체를 상자의 상 몇 개로 나눕니다. 극좌표처럼 상자의 가장자리에서 여러 점이 한 점으로 가거나 미분이 가역이 아니어도 괜찮습니다. 가장자리의 상은 차트로 읽었을 때 부피가 $0$이어서 적분에 들어가지 않습니다.

## 증명

:::idea
차트 하나 안에서는 열린집합 위의 변수 바꾸기이다. 일반의 경우는 두 단위분할을 곱해서 잘게 나눈 합을 두 가지로 묶는다. 상자로 나누는 계산도 단위분할로 차트 하나에 옮긴 뒤, 부피가 $0$인 콤팩트 집합을 버려도 적분이 같다는 것으로 얻는다.
:::

:::hint
$\omega = a\,dx_1 \wedge \dots \wedge dx_m = b\,dy_1 \wedge \dots \wedge dy_m$일 때 $s_xa$와 $s_yb$의 관계를 야코비 행렬식 $J = \det\bigl[\frac{\partial y_i}{\partial x_j}\bigr]$로 적어 보라. $J$의 부호는 어디로 가는가?
:::

:::hint
경계가 있는 차트에서 $\omega^x$의 받침은 열린집합 $x(U^\circ)$의 콤팩트 부분집합이 아닐 수 있다. 모자라는 부분은 어떤 초평면에 포함되는가?
:::

:::proof
**(가) 받침이 거의 드는 열린집합.** $m \ge 1$이고 $W \subseteq \mathbb{R}^m$이 열린집합, $C \subseteq \mathbb{R}^m$이 콤팩트하며 $C - W$의 부피가 $0$이라 하자. $F : \mathbb{R}^m \to \mathbb{R}$가 유계이고 $C$ 밖에서 $0$이며 $\mathbb{R}^m - (C - W)$의 모든 점에서 연속이면, $F$는 $\mathbb{R}^m$과 $W$에서 절대적분가능하고
$$
\int_W F = \int_{\mathbb{R}^m} F
$$
임을 보인다. 이 증명에서 괄호 번호는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $Z = C - W$는 콤팩트하므로 (6)의 뜻으로 $\mathbb{R}^m$에서 뺄 수 있는 집합이다. $F$는 $\mathbb{R}^m - Z$에서 연속이고 유계이므로 (2)의 (ii)와 (6)의 (iii)에 의해 $\mathbb{R}^m$에서 상자마다 적분가능하다. $C$를 포함하는 닫힌 상자 $R$과 $|F| \le \beta$인 $\beta$를 잡으면 $|F| \le \beta\chi_R$이므로 (4)의 (iii)과 (5)의 (ii)에 의해 절대적분가능하고, (5)의 (i)에 의해 $W$에서도 그렇다. $F^+$와 $F^-$도 같은 가정을 만족하므로 $F \ge 0$이라 해도 된다. (5)의 (i)에 의해 $\int_W F \le \int_{\mathbb{R}^m} F$이고, (6)의 (ii)에 의해 $\int_{\mathbb{R}^m} F = \int_{\mathbb{R}^m - Z} F$이다. $L \subseteq \mathbb{R}^m - Z$가 콤팩트하고 조르당 가측이라 하자. $L \cap C$는 $W$의 콤팩트 부분집합이므로 (1)의 (ii)에 의해 정해진 소진열의 한 항 $E = E_l(W)$에 포함되고, $L - E$에서 $F = 0$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (4)와 (8)에 의해
$$
\begin{aligned}
\int_L F &= \int_{L \cap E} F + \int_{L - E} F \\
&= \int_{L \cap E} F \le \int_E F \le \int_W F
\end{aligned}
$$
이다. $L$에 대한 상한을 잡으면 된다.

**(1).** (i) $K = \operatorname{supp} \omega$, $C = x(K)$라 하고 $F$를 $x(U)$에서 $\omega^x$, 밖에서 $0$인 함수라 하자. $C$는 콤팩트하고 $F$는 $C$ 밖에서 $0$이며, $\omega^x$가 연속이므로 유계이다. $C - x(U^\circ) = x(K \cap \operatorname{bdry} M)$은 $\{u_1 = 0\}$의 유계 부분집합이므로 부피가 $0$이다([[set-of-content-zero|부피가 0 인 집합]]). $C$에 들지 않는 점의 근방에서 $F = 0$이고 $C \cap x(U^\circ)$의 점의 근방에서 $F = \omega^x$이므로 (가)를 $W = x(U^\circ)$에 쓸 수 있다.

$(V, y)$도 $K \subseteq V$인 차트라 하자. $K \subseteq U \cap V$이므로 (가)를 $W = x((U \cap V)^\circ)$에도 쓸 수 있고, 두 적분은 모두 $\int_{\mathbb{R}^m} F$이므로
$$
\int_{x(U^\circ)} \omega^x = \int_{x((U \cap V)^\circ)} \omega^x
$$
이다. $y$에서도 같다. $\varphi = y \circ x^{-1} : x((U \cap V)^\circ) \to y((U \cap V)^\circ)$는 열린집합 사이의 미분동형이다. $U \cap V$에서 $\omega = b\,dy_1 \wedge \dots \wedge dy_m$이고 $J = \det\bigl[\frac{\partial y_i}{\partial x_j}\bigr]$이면 [[differential-form-on-a-manifold|다양체 위의 미분형식]]의 (2)의 (iv)에 의해 $a = bJ$이고, 방향의 (1)의 (i)에 의해 $s_x = s_y\operatorname{sgn} J$이므로 $s_xa = s_yb\,|J|$이다. 곧 $\omega^x(u) = \omega^y(\varphi(u))\,|\det D\varphi(u)|$이고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)에 의해 $\int_{x((U \cap V)^\circ)} \omega^x = \int_{y((U \cap V)^\circ)} \omega^y$이다.

(ii) [[smooth-partition-of-unity-on-a-manifold|단위분할]]의 (2)의 (i)의 $(\rho_k)$ 가운데 받침이 $\operatorname{supp} \omega$와 만나는 것은 유한 개이므로 이것을 $\chi_i$로 쓸 수 있다. $(U_i, x_i), \chi_i$와 $(V_l, y_l), \lambda_l$이 두 선택이라 하자. $\chi_i\omega = \sum_l \chi_i\lambda_l\omega$이고 모든 항의 받침은 $U_i$에 든다. $x_i(U_i^\circ)$ 위의 적분은 선형이므로
$$
\begin{aligned}
&\sum_i \int_{x_i(U_i^\circ)} (\chi_i\omega)^{x_i} \\
&\ = \sum_{i,l} \int_{x_i(U_i^\circ)} (\chi_i\lambda_l\omega)^{x_i} \\
&\ = \sum_{i,l} \int_{y_l(V_l^\circ)} (\chi_i\lambda_l\omega)^{y_l} \\
&\ = \sum_l \int_{y_l(V_l^\circ)} (\lambda_l\omega)^{y_l}
\end{aligned}
$$
이다. 둘째 등호는 $\operatorname{supp} \chi_i\lambda_l\omega \subseteq U_i \cap V_l$과 (i)이다. 마지막 문장은 $q = 1$이고 $\operatorname{supp} \omega$에서 $1$, $\operatorname{supp} \chi_1 \subseteq U$인 $\chi_1$을 단위분할의 (3)으로 잡은 것이다.

**(2).** $m = 0$이면 모두 유한합에 관한 말이다. $m \ge 1$이라 하자. (i) 두 형식의 받침의 합집합에서 합이 $1$인 $\chi_i$를 함께 쓴다. 방향을 바꾸면 모든 $s_x$의 부호가 바뀐다. (ii) $(U, x)$가 $M$의 차트이면 $(F^{-1}(U), x \circ F)$는 $N$의 차트이고, $F$의 부호가 $\varepsilon$이면 그 부호는 $\varepsilon\,s_x \circ F$이다. $F^*\omega$의 계수는 $a \circ F$이므로 $(F^*\omega)^{x \circ F} = \varepsilon\,\omega^x$이고 경계는 경계로 간다. $\chi_i \circ F$를 쓰면 된다. (iii) $\chi_i$의 받침이 $O$나 $M_1$, $M_2$ 가운데 하나에 들게 잡는다.

(iv) $0 \le \chi_i$인 것으로 잡으면 $(\chi_i\omega)^{x_i} \ge 0$이므로 적분은 $0$ 이상이다. 합이 $0$이면 모든 항이 $0$이고, 열린집합 위의 적분의 (7)의 (i)에 의해 $U_i^\circ$에서 $\chi_i\omega = 0$이다. 그래서 $M - \operatorname{bdry} M$에서 $\omega = \sum_i \chi_i\omega = 0$이고, 경계가 있는 다양체의 (3)의 (vi)에 의해 $\omega = 0$이다.

**(3).** (i) 항등사상이 부호가 $1$인 차트이다. (ii) $B = \{g = 0\}$은 콤팩트하고, 그 점 $p$를 품는 $P$의 차트 $z$로 $\{z_1 = 0\}$에 옮겨진다. $z^{-1}$은 부피가 $0$인 콤팩트 집합을 [[image-of-content-zero-under-c1-map|부피가 0 인 집합]]으로 보내므로 $p$의 근방과 $B$의 교집합의 부피가 $0$이고, 콤팩트성에 의해 $B$의 부피가 $0$이다. $\{g > 0\}$은 열린집합이므로 $P_+$의 위상적인 경계는 $B$에 포함되고, $P_+$는 [[jordan-measurable-set|조르당 가측]]이다. $\omega = f\,dx_1 \wedge \dots \wedge dx_m$이라 하고 $(U_i, y_i)$, $\chi_i$를 잡자. $\mathbb{R}^m$의 좌표로 적은 계수가 $\chi_if$이므로 (1)의 (i)에서처럼 변수를 바꾸면
$$
\int_{y_i(U_i^\circ)} (\chi_i\omega)^{y_i} = \int_{U_i^\circ} \chi_if
$$
이다. $P_+$ 밖에서 $0$으로 늘린 $\chi_if$에 $W = U_i^\circ$, $C = \operatorname{supp} \chi_i$로 (가)를 쓰면 이 값은 $\int_{\mathbb{R}^m} \chi_if$이고, 더하면 열린집합 위의 적분의 (5)의 (ii)에 의해 $\int_{P_+} f$이다. 닫힌구간은 $g(t) = (t - a)(b - t)$인 경우이고, $1$차원의 상자 위의 적분은 [[riemann-integral-on-a-box-in-low-dimensions|리만 적분]]이다.

**(4).** $\operatorname{Int} T_i$는 연결이므로 방향의 (6)에 의해 $\varepsilon_i$는 상수이다. 차트 $(U, x)$에서 $\omega = a\,dx_1 \wedge \dots \wedge dx_m$이면 $c_i^{-1}(U) \cap \operatorname{Int} T_i$에서 $h_i = (a \circ c_i)\det D(x \circ c_i)$이다. $x \circ c_i$의 매끄러운 연장을 쓰면 오른쪽은 $T_i$의 경계의 점까지 연속이고, 그 점에서의 값은 안쪽에서 오는 극한이므로 연장에 따르지 않는다. 그래서 $h_i$는 $T_i$ 위의 연속함수로 늘어난다.

양변은 $\omega$에 대해 선형이므로 $\omega$를 $\chi_j\omega$로 바꾸어 $\operatorname{supp} \omega$가 차트의 정의역 $U$에 든다고 해도 된다. $K = \operatorname{supp} \omega$, $C = x(K)$, $C_i = c_i^{-1}(K)$라 하자. $V_i = c_i^{-1}(U) \cap \operatorname{Int} T_i$와 $g_i = x \circ c_i : V_i \to \mathbb{R}^m$을 두면 경계가 있는 다양체의 (1)의 (ii)에 의해 $c_i(V_i) \subseteq U^\circ$이고, $g_i$는 단사이며 미분이 가역이므로 $G_i = g_i(V_i)$는 $\mathbb{R}^m$의 열린집합이다. $G_1, \dots, G_q$는 서로소이다. $G$를 그 합집합이라 하자.

$C - G$의 점은 어떤 $i$에 대하여 $c_i(C_i \cap \partial T_i)$의 점의 $x$에 의한 상이다. $C_i \cap \partial T_i$는 콤팩트하고 부피가 $0$이며 $c_i^{-1}(U)$에 포함된다. 그 점마다 $x \circ c_i$가 어떤 닫힌 공의 근방으로 매끄럽게 늘어나므로, 콤팩트성에 의해 유한 개의 공으로 나누어 연속미분가능한 사상과 부피가 0 인 집합의 (1)을 쓰면 $x(c_i(C_i \cap \partial T_i))$의 부피는 $0$이다. 따라서 $C - G$의 부피는 $0$이다. $F$를 (1)의 (i)의 함수라 하자. $x(K \cap \operatorname{bdry} M) \subseteq C - G$이므로 $F$는 $\mathbb{R}^m - (C - G)$에서 연속이다. (가)를 $W = x(U^\circ)$와 $W = G$에 쓰고 열린집합 위의 적분의 (5)의 (iii)과 변수 바꾸기의 (3)을 쓰면
$$
\begin{aligned}
\int_M \omega &= \int_G F = \sum_{i=1}^{q} \int_{G_i} F \\
&= \sum_{i=1}^{q} \int_{V_i} (F \circ g_i)\,|\det Dg_i|
\end{aligned}
$$
이다. $V_i$에서 $F \circ g_i = (s_xa) \circ c_i$이고 $\varepsilon_i = s_x(c_i(u))\operatorname{sgn} \det Dg_i(u)$이므로 피적분함수는 $\varepsilon_ih_i$이다. $h_i$를 $T_i$ 밖에서 $0$으로 늘린 함수는 $C_i$ 밖에서 $0$이고 $C_i - V_i = C_i - \operatorname{Int} T_i \subseteq \partial T_i$ 밖에서 연속이다. (가)를 $W = V_i$에 쓰고 열린집합 위의 적분의 (5)의 (ii)를 쓰면 $\int_{V_i} h_i = \int_{\mathbb{R}^m} h_i = \int_{T_i} h_i$이다.

**(5).** 받침은 $\operatorname{supp} \omega \times \operatorname{supp} \eta$에 포함되는 닫힌집합이므로 콤팩트하다. $m, k \ge 1$이라 하자. $(U_i, x_i), \chi_i$를 $\omega$에, $(V_l, y_l), \lambda_l$을 $\eta$에 대한 선택이라 하면, 차트 $x_i \times y_l$과 함수 $(\chi_i \circ \pi)(\lambda_l \circ \rho)$는 $\pi^*\omega \wedge \rho^*\eta$에 대한 선택이다. 방향의 (5)에 의해 차트의 부호는 곱이고 계수도 곱이므로, 차트로 읽은 함수는 $u \frown v$에서 $(\chi_i\omega)^{x_i}(u)\,(\lambda_l\eta)^{y_l}(v)$이고 정의역은 $x_i(U_i^\circ) \frown y_l(V_l)$이다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 그 적분은 두 적분의 곱이고, $i$와 $l$에 대해 더하면 된다. $m = 0$이면 $M \times K$는 $\{p\} \times K$들의 서로소 합집합이고 그 방향은 $o_p$를 $K$의 방향에 곱한 것이므로 양변은 $\sum_p o_p\,\omega(p)\int_K \eta$이다. $k = 0$일 때도 같다.
:::

## 예시와 반례

:::example[원 위의 적분]
$\mathbb{S}^1$에 표준 방향을 주고 $\omega$를 $x\,dy - y\,dx$를 제한한 형식이라 합시다. $c(t) = (\cos t, \sin t)$, $T = [0, 2\pi]$는 (4)의 조건을 만족합니다. 두 끝점이 같은 점으로 가지만 끝점은 $\operatorname{Int} T$에 들지 않습니다. $c'(t)$는 양의 기저이므로 $\varepsilon = 1$이고
$$
h(t) = \cos t \cdot \cos t + \sin t \cdot \sin t = 1
$$
이므로 $\int_{\mathbb{S}^1} \omega = 2\pi$입니다.
:::

:::example[극좌표로 계산한 원판의 넓이]
$D = C(0, 1) \subseteq \mathbb{R}^2$에 표준 방향을 주고 $c(r, t) = (r\cos t, r\sin t)$를 $T = [0, 1] \times [0, 2\pi]$에서 씁니다. $r = 0$인 변은 통째로 원점으로 가고 거기서는 미분이 가역이 아니지만, 안쪽에서는 (4)의 조건이 성립합니다. $c^*(dx \wedge dy) = r\,dr \wedge dt$이므로
$$
\int_D dx \wedge dy = \int_0^{2\pi}\int_0^1 r\,dr\,dt = \pi
$$
입니다.
:::

:::counterexample[부호를 곱하지 않으면 차트에 따라 값이 바뀐다]
$\mathbb{R}$에서 $\omega = b\,dx$이고 $b \ge 0$은 받침이 콤팩트하며 $0$이 아니라고 합시다. 차트 $y = -x$에서 $\omega = -b(-y)\,dy$이므로 계수만 적분하면 $x$로는 $\int b > 0$, $y$로는 $-\int b$를 얻습니다. 표준 방향에 관한 $y$의 부호 $-1$을 곱하면 두 값이 같아집니다. 방향을 줄 수 없는 다양체에서는 모든 차트의 부호를 함께 맞출 수 없으므로 이 정의를 쓸 수 없습니다.
:::

## 확인 질문

:::check[(4)에서 $c_i(\operatorname{Int} T_i)$들이 서로소라는 조건을 빼면 어떻게 되는가?]
겹치는 부분을 여러 번 셉니다. 원을 $c(t) = (\cos t, \sin t)$, $T = [0, 4\pi]$로 덮으면 $\int_T h = 4\pi$가 됩니다. 이때는 $\operatorname{Int} T$에서 단사라는 조건이 깨집니다. 같은 $[0, 2\pi]$ 매개화를 두 번 쓰면 서로소라는 조건이 깨지고 합은 역시 $4\pi$입니다.
:::

:::check[$M$이 콤팩트하고 $\omega \in \Omega^m(M)$이며 $\int_M \omega = 0$이면 $\omega = 0$인가?]
아닐 수 있습니다. 원에서 $\omega = x\,(x\,dy - y\,dx)$의 적분은 $\int_0^{2\pi} \cos t\,dt = 0$입니다. (2)의 (iv)는 $\omega$가 양의 기저에 $0$ 이상의 값을 줄 때의 말입니다.
:::
