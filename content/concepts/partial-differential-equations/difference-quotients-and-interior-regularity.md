---
title: 차분몫과 안쪽 정칙성
title_en: Difference Quotients and Interior Regularity
aliases: [차분몫 방법, 안쪽 정칙성, 타원형 정칙성, difference quotient method, interior regularity, elliptic regularity]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35J15", "46E35"]
level: undergrad
summary: "한 방향으로 조금 옮겨 뺀 차를 옮긴 거리로 나눈 차분몫의 크기로 약한 도함수가 있는지를 판정한다. 이것으로 계수가 연속미분가능한 타원형 방정식의 약한 해가 영역의 안쪽에서 두 번 약하게 미분된다는 것을 보이고, 계수와 오른쪽이 매끄러우면 해가 매끄러운 함수로 주어져 방정식이 점마다 성립한다는 것을 증명한다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1, higher-sobolev-spaces-and-continuity, weak-solution-of-the-dirichlet-problem, change-of-variables-in-l2, square-integrable-functions-on-an-open-set, smooth-map-on-a-subset, parameter-integral-on-an-open-set, fubini-theorem-on-a-box, mollification-in-l2, smooth-bump-functions, product-and-change-of-variables-in-h1, sobolev-space-h1-zero, local-approximation-in-h1, mean-value-theorem, classical-and-weak-solutions, weak-derivatives-of-classical-functions, weak-solutions-near-smooth-data]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "차분몫의 정의 elliptic.tex:3443–3482 (method of difference quotient), 차분몫의 수반 elliptic.tex:3484–3502, Local Regularity 소절의 Elliptic Regularity Theorem elliptic.tex:5078–5085 와 그 따름정리 elliptic.tex:5191–5197"
    checked: original
    note: "출처의 정리는 계수가 매끄러운 일반 차수의 타원형 작용소와 초함수 해에 대한 것이다. 이 항목은 차수가 2 이고 발산 꼴인 방정식의 𝐇¹ 해만 다루고, (3) 에서는 계수가 한 번 연속미분가능하다고만 가정한다. 증명은 잘라낸 해를 공간 전체로 옮긴 뒤 차분몫을 시험 원소로 쓰는 것으로 새로 적었다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, (S8) (p.5); 1.2절 A review on the Laplace equation, Corollary 1.12 (p.14)"
    checked: original
    note: "(S8)은 차분몫의 노름을 기울기의 노름으로 누르는 것과 그 역을 일반적인 지수로 증명 없이 적는다. 지수 2 인 경우가 (1)과 (2)이다. Corollary 1.12 는 계수가 상수이고 오른쪽이 0 인 경우의 매끄러움이다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.9 (p.23)"
    checked: original
    note: "경계와 계수가 충분히 매끄러우면 𝐇ᵏ 의 오른쪽에서 디리클레 문제의 해가 영역 전체에서 𝐇ᵏ⁺² 에 든다는 것을 증명 없이 적는다. (4)의 (i)은 경계에 관한 가정을 두지 않는 대신 안쪽에서만 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 된다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_g$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\mathsf{D}_ju$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이다. $\mathbf{H}^k(\Omega)$와 $\mathbf{H}^k_{\mathrm{loc}}(\Omega)$는 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]의 것이다. 계수의 조건과 "약한 꼴로 만족한다"는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이다. $e_j$는 $\mathbb{R}^n$의 $j$번째 표준기저벡터이다.

**차분몫.** $V \subseteq \Omega$가 열린집합이고 $h \ne 0$인 실수에 대하여 $V + he_j = \{x + he_j : x \in V\}$가 $\Omega$에 포함된다고 하자. $T : V \to V + he_j$를 $T(x) = x + he_j$로 두고, $u \in \mathbf{L}^2(\Omega)$의 $V$ 위의 **차분몫**(difference quotient)을
$$
\begin{aligned}
&\Delta_{h,j}u \\
&\ = \frac{1}{h}\bigl(T^*(\operatorname{res}_{V + he_j}u) - \operatorname{res}_Vu\bigr)
\end{aligned}
$$
로 정한다. 이것은 $\mathbf{L}^2(V)$의 원소이다. $T^*$는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 당김이다. $f \in \mathcal{R}^2(\Omega)$([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]])이고 $u = J_\Omega f$이면 $\Delta_{h,j}u$는 $x \in V$에서의 값이 $h^{-1}(f(x + he_j) - f(x))$인 함수가 주는 원소이다.

1. (차분몫의 크기) $u \in \mathbf{L}^2(\Omega)$이고 $\mathsf{D}_ju$가 있다고 하자. 열린집합 $V$와 $h \ne 0$이 모든 $x \in V$와 $t \in [0, 1]$에서 $x + the_j \in \Omega$를 만족하면
   $$
   \lVert \Delta_{h,j}u \rVert \le \lVert \mathsf{D}_ju \rVert
   $$
   이다. 왼쪽은 $\mathbf{L}^2(V)$의 노름이고 오른쪽은 $\mathbf{L}^2(\Omega)$의 노름이다.
2. (차분몫으로 하는 판정) $u \in \mathbf{L}^2(\Omega)$이고 실수 $C \ge 0$이 있어, 폐포가 $\Omega$에 포함되는 콤팩트 집합인 모든 열린집합 $V$에 대하여 양수 $\delta$가 있고 $0 < |h| < \delta$이면 $V + he_j \subseteq \Omega$이며 $V$ 위의 차분몫이 $\lVert \Delta_{h,j}u \rVert \le C$라 하자. 그러면 $\mathsf{D}_ju$가 있고 $\lVert \mathsf{D}_ju \rVert \le C$이다.
3. (두 번째 약한 도함수) $(A, c_0)$이 $\Omega$에서 상수 $c$, $C$로 계수의 조건을 만족하고 $A = (a_{ik})$의 모든 성분이 연속미분가능하다고 하자. $f \in \mathbf{L}^2(\Omega)$이고 $u \in \mathbf{H}^1(\Omega)$가 $\Omega$에서
   $$
   -\operatorname{div}(A\operatorname{grad} u) + c_0u = f
   $$
   를 약한 꼴로 만족하면 $u \in \mathbf{H}^2_{\mathrm{loc}}(\Omega)$이다. 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V$마다 다음이 성립한다.
   - (i) $f$와 $u$에 상관없는 실수 $K \ge 0$이 있어, 모든 $i$, $j$에서 $\lVert \mathsf{D}_i\mathsf{D}_j(\operatorname{res}_Vu) \rVert \le K(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1})$이다.
   - (ii) $u_V = \operatorname{res}_Vu$로 쓰면 $\mathbf{L}^2(V)$에서
     $$
     \begin{aligned}
     &-\sum_{i,k=1}^{n} \mathsf{D}_i(\mathsf{M}_{a_{ik}}\mathsf{D}_ku_V) \\
     &\quad + \mathsf{M}_{c_0}u_V = \operatorname{res}_Vf
     \end{aligned}
     $$
     이다. 여기서 $\mathsf{M}_{a_{ik}}$와 $\mathsf{M}_{c_0}$은 $V$로 제한한 함수를 곱하는 작용소이다.
4. (매끄러운 자료) (3)의 가정에 더해 $A$의 모든 성분과 $c_0$이 [[smooth-map-on-a-subset|매끄럽다고]] 하자.
   - (i) $k \ge 0$이 정수이고 $f \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$이면 $u \in \mathbf{H}^{k+2}_{\mathrm{loc}}(\Omega)$이다.
   - (ii) $f$가 매끄러운 함수 $f_0 \in \mathcal{R}^2(\Omega)$으로 주어지면, 곧 $f = J_\Omega f_0$이면, 매끄러운 함수 $U \in \mathcal{R}^2(\Omega)$가 정확히 하나 있어 $u = J_\Omega U$이고 $\Omega$의 모든 점에서
     $$
     -\operatorname{div}(A\operatorname{grad} U) + c_0U = f_0
     $$
     이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be open, possibly unbounded.

**Difference quotient.** Let $V \subseteq \Omega$ be open and $h \ne 0$ with $V + he_j \subseteq \Omega$, and let $T(x) = x + he_j$ on $V$. For $u \in \mathbf{L}^2(\Omega)$ put
$$
\begin{aligned}
&\Delta_{h,j}u \\
&\ = \frac{1}{h}\bigl(T^*(\operatorname{res}_{V + he_j}u) - \operatorname{res}_Vu\bigr),
\end{aligned}
$$
an element of $\mathbf{L}^2(V)$.
If $u = J_\Omega f$, this is the element given by $h^{-1}(f(x + he_j) - f(x))$.

1. (Size) If $\mathsf{D}_ju$ exists and $x + the_j \in \Omega$ for all $x \in V$ and $t \in [0, 1]$, then $\lVert \Delta_{h,j}u \rVert \le \lVert \mathsf{D}_ju \rVert$.
2. (Criterion) Let $C \ge 0$. Suppose that for every open $V$ whose closure is a compact subset of $\Omega$ there is $\delta > 0$ such that $0 < |h| < \delta$ implies $V + he_j \subseteq \Omega$ and $\lVert \Delta_{h,j}u \rVert \le C$ on $V$. Then $\mathsf{D}_ju$ exists and $\lVert \mathsf{D}_ju \rVert \le C$.
3. (Second weak derivatives) Let $(A, c_0)$ satisfy the coefficient condition with constants $c$, $C$, and let the entries of $A$ be continuously differentiable. If $f \in \mathbf{L}^2(\Omega)$ and $u \in \mathbf{H}^1(\Omega)$ satisfies $-\operatorname{div}(A\operatorname{grad} u) + c_0u = f$ weakly in $\Omega$, then $u \in \mathbf{H}^2_{\mathrm{loc}}(\Omega)$. For every open $V$ whose closure is a compact subset of $\Omega$: (i) there is $K \ge 0$, independent of $f$ and $u$, with $\lVert \mathsf{D}_i\mathsf{D}_j(\operatorname{res}_Vu) \rVert \le K(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1})$ for all $i$, $j$; (ii) with $u_V = \operatorname{res}_Vu$ we have $-\sum_{i,k} \mathsf{D}_i(\mathsf{M}_{a_{ik}}\mathsf{D}_ku_V) + \mathsf{M}_{c_0}u_V = \operatorname{res}_Vf$ in $\mathbf{L}^2(V)$.
4. (Smooth data) Suppose in addition that the entries of $A$ and $c_0$ are smooth. (i) If $f \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$ with an integer $k \ge 0$, then $u \in \mathbf{H}^{k+2}_{\mathrm{loc}}(\Omega)$. (ii) If $f = J_\Omega f_0$ with a smooth $f_0 \in \mathcal{R}^2(\Omega)$, then there is exactly one smooth $U \in \mathcal{R}^2(\Omega)$ with $u = J_\Omega U$, and $-\operatorname{div}(A\operatorname{grad} U) + c_0U = f_0$ at every point of $\Omega$.
:::

## 직관

약한 해는 한 번만 약하게 미분할 수 있는 원소로 출발합니다. 방정식을 보면 두 번 미분한 것들의 한 조합이 $f$와 같으니 두 번째 도함수도 있을 것 같습니다. 그러나 조합 하나가 좋다고 해서 낱낱의 이계도함수가 좋다는 보장은 없고, 아직 있는지도 모르는 것을 식에 넣을 수도 없습니다.

차분몫은 이 어려움을 피하는 도구입니다. 도함수와 달리 $\Delta_{h,j}u$는 늘 있습니다. 방정식을 $h$만큼 옮긴 것에서 원래의 방정식을 빼고 $h$로 나누면 $\Delta_{h,j}u$가 거의 같은 방정식을 만족합니다. 그래서 $\Delta_{h,j}u$의 기울기를 에너지로 누를 수 있는데, 누르는 수가 $h$에 상관없습니다. 그러면 (2)에 의해 기울기의 도함수가 정말로 있습니다.

(4)는 이것을 되풀이한 것입니다. 이제 방정식을 미분해도 되므로, $\mathsf{D}_mu$가 같은 꼴의 방정식을 만족한다는 것에서 세 번째, 네 번째 도함수를 차례로 얻습니다.

## 증명

:::idea
(1)과 (2)는 차분을 시험함수로 넘겨 증명합니다. 시험함수의 차분몫은 어떤 시험함수의 편도함수입니다. (3)은 $u$를 잘라 내 공간 전체의 방정식으로 바꾼 뒤, 차분몫의 차분몫을 시험 원소로 넣습니다. (4)는 $k$에 관한 귀납법입니다.
:::

:::hint
$\varphi \in C_c^1(V)$일 때 $h^{-1}(\varphi(x) - \varphi(x - he_j))$는 어떤 함수를 $x_j$로 편미분한 것일까요? $\varphi$를 선분 위에서 평균해 보세요.
:::

:::hint
공간 전체에서 $z = \Delta_{h,j}w$로 두고 시험 원소로 $-\Delta_{-h,j}z$를 넣으면 왼쪽에 $\langle \mathsf{D}z, \mathsf{M}_A\mathsf{D}z \rangle$와 비슷한 것이 나옵니다. 오른쪽에 나오는 $\lVert \Delta_{-h,j}z \rVert$는 (1)로 누를 수 있습니다.
:::

:::proof
**차분을 넘기는 식.** $V$와 $V + he_j$가 $\Omega$에 포함되고 $\varphi \in C_c(V)$라 하자. $\varphi$를 $0$으로 늘인 함수도 $\varphi$로 쓰면 $x$에서의 값이 $\varphi(x - he_j)$인 함수는 $V + he_j$에 포함되는 콤팩트 집합 밖에서 $0$이다. 𝐋² 에서의 변수변환의 (2)와 (3)에 의해 $\langle T^*(\operatorname{res}_{V + he_j}u), J_V\varphi \rangle$는 $u$와 이 함수가 주는 원소의 내적이므로
$$
\begin{aligned}
&\langle \Delta_{h,j}u, J_V\varphi \rangle = -\langle u, J_\Omega\psi_h \rangle, \\
&\psi_h(x) = \frac{\varphi(x) - \varphi(x - he_j)}{h}
\end{aligned} \qquad (*)
$$
이다.

**1의 증명.** $\varphi \in C_c^1(V)$가 콤팩트 집합 $K \subseteq V$ 밖에서 $0$이라 하고
$$
\psi(x) = \int_0^1 \varphi(x - the_j)\,dt
$$
로 두자. $\psi$는 콤팩트 집합 $K' = \{x + the_j : x \in K,\ 0 \le t \le 1\}$ 밖에서 $0$이고 가정에 의해 $K' \subseteq \Omega$이다. [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)와 (3)에 의해 $\psi$는 연속미분가능하므로 $\psi \in C_c^1(\Omega)$이고, $\partial_j\psi(x) = \int_0^1 \partial_j\varphi(x - the_j)\,dt$이다. $t$에서의 값이 $\varphi(x - the_j)$인 함수의 도함수는 $-h\,\partial_j\varphi(x - the_j)$이므로 $\partial_j\psi = \psi_h$이다. $0 \le \int_0^1 (\varphi(x - the_j) - \psi(x))^2\,dt = \int_0^1 \varphi(x - the_j)^2\,dt - \psi(x)^2$이므로 $\psi(x)^2 \le \int_0^1 \varphi(x - the_j)^2\,dt$이다. 모두 콤팩트 집합 밖에서 $0$인 연속함수이므로, $K$와 $K'$을 포함하는 상자에서 $x$에 대하여 적분해 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5)로 순서를 바꾸면 $\lVert \psi \rVert_\Omega \le \lVert \varphi \rVert_V$이다. $(*)$와 약한 도함수의 정의에 의해
$$
\begin{aligned}
|\langle \Delta_{h,j}u, J_V\varphi \rangle| &= |\langle u, J_\Omega(\partial_j\psi) \rangle| \\
&= |\langle \mathsf{D}_ju, J_\Omega\psi \rangle| \\
&\le \lVert \mathsf{D}_ju \rVert\,\lVert J_V\varphi \rVert
\end{aligned}
$$
이다. 이런 $J_V\varphi$ 전체는 $\mathbf{L}^2(V)$에서 조밀하므로([[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)) $\varphi$ 대신 $\mathbf{L}^2(V)$의 모든 원소를 넣어도 부등식이 성립한다. $\Delta_{h,j}u$ 자신을 넣어 (1)을 얻는다.

**2의 증명.** $\varphi \in C_c^\infty(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $K \subseteq V$이고 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V$를 잡는다. $|h|$가 작으면 $(*)$와 가정에 의해 $|\langle u, J_\Omega\psi_h \rangle| \le C\lVert \varphi \rVert_\Omega$이다. $h \to 0$일 때 $\psi_h$는 $\Omega$에 포함되는 하나의 콤팩트 집합 밖에서 $0$이면서 $\partial_j\varphi$로 고르게 수렴한다. 실제로 $\psi_h(x) = \int_0^1\partial_j\varphi(x - the_j)\,dt$이고 $\partial_j\varphi$는 고르게 연속이다. 따라서 $J_\Omega\psi_h$는 $J_\Omega(\partial_j\varphi)$로 수렴하고 $|\langle u, J_\Omega(\partial_j\varphi) \rangle| \le C\lVert \varphi \rVert_\Omega$이다. 약한 도함수의 (3)에 의해 $\mathsf{D}_ju$가 있고 $\lVert \mathsf{D}_ju \rVert \le C$이다.

**3의 증명.** $f_1 = f - \mathsf{M}_{c_0}u \in \mathbf{L}^2(\Omega)$로 두면 $u$는 $-\operatorname{div}(A\operatorname{grad} u) = f_1$을 약한 꼴로 만족한다. 영집합은 공을 포함하지 않으므로 무시할 수 있는 집합의 여집합은 $\Omega$에서 조밀하고, $A$는 연속이므로 계수의 조건의 두 부등식은 $\Omega$의 모든 점에서 성립한다.

*잘라내기.* $V$가 진술의 열린집합이라 하자. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $\overline{V}$를 품는 열린집합에서 $1$이고 콤팩트 집합 $K_1 \subseteq \Omega$ 밖에서 $0$인 $\eta \in C_c^\infty(\Omega)$가 있다. $w = \mathsf{M}_\eta u$라 하자. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $w \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_kw = \mathsf{M}_\eta\mathsf{D}_ku + \mathsf{M}_{\partial_k\eta}u$이다. $b_i = \sum_k a_{ik}\partial_k\eta$는 $C_c^1(\Omega)$의 원소이므로 $\mathsf{M}_{b_i}u \in \mathbf{H}^1(\Omega)$이다. $\varphi \in C_c^1(\Omega)$이고 $v = J_\Omega\varphi$이면 $\mathsf{M}_\eta\mathsf{D}_iv = \mathsf{D}_i(\mathsf{M}_\eta v) - \mathsf{M}_{\partial_i\eta}v$이므로
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}w \rangle \\
&= \langle \mathsf{D}(\mathsf{M}_\eta v), \mathsf{M}_A\mathsf{D}u \rangle \\
&\quad - \sum_i \langle v, \mathsf{M}_{\partial_i\eta}(\mathsf{M}_A\mathsf{D}u)_i \rangle \\
&\quad + \sum_i \langle \mathsf{D}_iv, \mathsf{M}_{b_i}u \rangle
\end{aligned}
$$
이다. 오른쪽의 첫째 항은 $u$의 방정식에 의해 $\langle \mathsf{M}_\eta v, f_1 \rangle$이고, 셋째 항은 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 $-\sum_i \langle v, \mathsf{D}_i(\mathsf{M}_{b_i}u) \rangle$이다. 그러므로
$$
\begin{aligned}
g &= \mathsf{M}_\eta f_1 - \sum_i \mathsf{M}_{\partial_i\eta}(\mathsf{M}_A\mathsf{D}u)_i \\
&\quad - \sum_i \mathsf{D}_i(\mathsf{M}_{b_i}u)
\end{aligned}
$$
로 두면 $g \in \mathbf{L}^2(\Omega)$이고 $w$는 $\Omega$에서 $-\operatorname{div}(A\operatorname{grad} w) = g$를 약한 꼴로 만족한다. $w$, $\mathsf{D}_kw$, $g$를 $\Omega - K_1$로 제한하면 모두 $0$이다. 식의 모양에서 $f$와 $u$에 상관없는 실수 $K'$이 있어
$$
\lVert g \rVert + \lVert \mathsf{D}w \rVert \le K'(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1})
$$
이다.

*공간 전체로.* 같은 범프 함수 항목의 (4)에 의해 $K_1$을 품는 열린집합 $W \subseteq \Omega$에서 $1$이고 $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $0$인 매끄러운 함수 $\chi : \mathbb{R}^n \to [0, 1]$이 있다. $I_n$이 단위행렬일 때 $\Omega$에서 $B = \chi A + (1 - \chi)cI_n$, $\Omega$ 밖에서 $B = cI_n$으로 두면, $B = (b_{ik})$의 성분은 $\mathbb{R}^n$에서 연속미분가능하고 성분과 그 편도함수는 유계이며 모든 $x$, $\xi$에서 $\langle B(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2$이다. 모든 $|\partial_mb_{ik}|$가 $M$ 이하라 하자. $\widetilde{w} = \operatorname{ext}_{\mathbb{R}^n}w$와 $\widetilde{g} = \operatorname{ext}_{\mathbb{R}^n}g$로 쓰면 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (4)의 (i)에 의해 $\widetilde{w} \in \mathbf{H}^1(\mathbb{R}^n)$이고 $\mathsf{D}_k\widetilde{w} = \operatorname{ext}_{\mathbb{R}^n}(\mathsf{D}_kw)$이다. $\varphi \in C_c^\infty(\mathbb{R}^n)$이면 $\chi\varphi$를 $\Omega$로 제한한 함수는 $C_c^1(\Omega)$의 원소이고 $W$에서 $\varphi$와 같다. $\mathsf{D}\widetilde{w}$와 $\widetilde{g}$는 $K_1$ 밖에서 $0$이고 $W$에서 $B = A$이므로, $w$의 방정식에 이 함수를 넣으면 $v = J_{\mathbb{R}^n}\varphi$에서
$$
\langle \mathsf{D}v, \mathsf{M}_B\mathsf{D}\widetilde{w} \rangle = \langle v, \widetilde{g} \rangle
$$
를 얻는다. 매끄러운 함수로 하는 안쪽 어림의 (2)의 (ii)에 의해 이런 $v$는 $\mathbf{H}^1(\mathbb{R}^n)$에서 조밀하고 두 쪽은 $v$에 대하여 연속이므로, 이 식은 모든 $v \in \mathbf{H}^1(\mathbb{R}^n)$에서 성립한다.

*차분몫을 시험 원소로.* $j$와 $h \ne 0$을 정하고 $T(x) = x + he_j$라 하자. 이제 $V$와 $\Omega$가 모두 $\mathbb{R}^n$인 차분몫을 쓰고 $\Delta_h = \Delta_{h,j}$로 줄여 쓴다. 𝐋² 에서의 변수변환의 (2)와 (3), 약한 도함수의 곱과 변수변환의 (4)의 (ii)에 의해 모든 $p, q \in \mathbf{L}^2(\mathbb{R}^n)$과 $y \in \mathbf{H}^1(\mathbb{R}^n)$, 그리고 유계인 연속함수 $b$에서
$$
\begin{gathered}
\langle \Delta_hp, q \rangle = -\langle p, \Delta_{-h}q \rangle, \\
\mathsf{D}_i(\Delta_hy) = \Delta_h(\mathsf{D}_iy), \\
\Delta_h(\mathsf{M}_bp) = \mathsf{M}_{b \circ T}\Delta_hp + \mathsf{M}_{b'}p
\end{gathered}
$$
이다. 여기서 $b'(x) = h^{-1}(b(x + he_j) - b(x))$이다. $z = \Delta_h\widetilde{w} \in \mathbf{H}^1(\mathbb{R}^n)$으로 두고 $v = -\Delta_{-h}z$를 위의 식에 넣는다. $B'(x) = h^{-1}(B(x + he_j) - B(x))$로 쓰면
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_B\mathsf{D}\widetilde{w} \rangle \\
&\quad = \langle \mathsf{D}z, \Delta_h(\mathsf{M}_B\mathsf{D}\widetilde{w}) \rangle \\
&\quad = \langle \mathsf{D}z, \mathsf{M}_{B \circ T}\mathsf{D}z \rangle \\
&\qquad + \langle \mathsf{D}z, \mathsf{M}_{B'}\mathsf{D}\widetilde{w} \rangle
\end{aligned}
$$
이다. 유계 함수를 곱하는 작용소의 (5)에 의해 오른쪽의 첫째 항은 $c\lVert \mathsf{D}z \rVert^2$ 이상이다. [[mean-value-theorem|평균값 정리]]에 의해 $B'$의 성분의 절댓값은 $M$ 이하이므로 $\lVert B'(x)\xi \rVert \le nM\lVert \xi \rVert$이고, 둘째 항의 절댓값은 $nM\lVert \mathsf{D}z \rVert\lVert \mathsf{D}\widetilde{w} \rVert$ 이하이다. (1)에 의해 $\lVert v \rVert = \lVert \Delta_{-h}z \rVert \le \lVert \mathsf{D}_jz \rVert \le \lVert \mathsf{D}z \rVert$이므로
$$
\begin{aligned}
c\lVert \mathsf{D}z \rVert^2 &\le \lVert \mathsf{D}z \rVert\,\lVert \widetilde{g} \rVert \\
&\quad + nM\lVert \mathsf{D}z \rVert\,\lVert \mathsf{D}\widetilde{w} \rVert
\end{aligned}
$$
이고, 따라서
$$
\lVert \mathsf{D}z \rVert \le \frac{1}{c}\bigl(\lVert g \rVert + nM\lVert \mathsf{D}w \rVert\bigr)
$$
이다($\lVert \mathsf{D}z \rVert = 0$이면 분명하다). 오른쪽은 $h$에 상관없다.

*마무리.* $\mathsf{D}_iz = \Delta_h(\mathsf{D}_i\widetilde{w})$이므로 (2)를 $\mathsf{D}_i\widetilde{w} \in \mathbf{L}^2(\mathbb{R}^n)$에 쓰면(열린 부분집합 위의 차분몫은 공간 전체의 차분몫을 제한한 것이다) 모든 $i$, $j$에서 $\mathsf{D}_j\mathsf{D}_i\widetilde{w}$가 있고 그 노름은 마지막 식의 오른쪽 이하이다. $\eta$는 $V$에서 $1$이므로 $\operatorname{res}_V\widetilde{w} = \operatorname{res}_Vu$이다. 약한 도함수의 (5)의 (i)에 의해 $\operatorname{res}_Vu \in \mathbf{H}^2(V)$이고, $K = c^{-1}(1 + nM)K'$으로 (i)이 성립한다. $V$는 임의이므로 $u \in \mathbf{H}^2_{\mathrm{loc}}(\Omega)$이다.

*(ii).* $a_{ik}$와 그 편도함수는 $\overline{V}$에서 유계이므로 $\mathsf{M}_{a_{ik}}\mathsf{D}_ku_V \in \mathbf{H}^1(V)$이다. 디리클레 문제의 약한 해의 (5)의 (i)에 의해 $u_V$는 $V$에서 방정식을 약한 꼴로 만족한다. $\varphi \in C_c^1(V)$와 $v = J_V\varphi$를 넣고 공간 𝐇¹₀(Ω)의 (5)로 미분을 옮기면, $v$와
$$
\begin{aligned}
&-\sum_{i,k} \mathsf{D}_i(\mathsf{M}_{a_{ik}}\mathsf{D}_ku_V) \\
&\quad + \mathsf{M}_{c_0}u_V - \operatorname{res}_Vf
\end{aligned}
$$
의 내적이 $0$이다. 𝐋² 의 원소를 매끄럽게 하기의 (5)에 의해 이 원소는 $0$이다.

**4의 증명.** (i) 모든 $\Omega$, $A$, $c_0$, $f$, $u$에 대한 주장을 $k$에 관한 귀납법으로 보인다. $k = 0$이면 (3)이다. $k$에서 성립한다고 하고 $f \in \mathbf{H}^{k+1}_{\mathrm{loc}}(\Omega)$라 하자. $V$가 (3)의 열린집합이면, $\overline{V} \subseteq V_1$이고 $\overline{V_1}$이 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V_1$이 있다. 귀납 가정에 의해 $u_1 = \operatorname{res}_{V_1}u \in \mathbf{H}^{k+2}(V_1)$이고, $f_1 = \operatorname{res}_{V_1}f \in \mathbf{H}^{k+1}(V_1)$이다. $A$의 성분, $c_0$과 그 모든 편도함수는 $V_1$에서 유계이다. $m \in \{1, \dots, n\}$을 정하고 $y = \mathsf{D}_mu_1 \in \mathbf{H}^{k+1}(V_1)$이라 하자. $\varphi \in C_c^\infty(V_1)$이고 $v = J_{V_1}\varphi$이면, 곱의 미분과 부분적분에 의해
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}y \rangle \\
&= \sum_{i,l} \langle \mathsf{D}_iv, \mathsf{D}_m(\mathsf{M}_{a_{il}}\mathsf{D}_lu_1) \rangle \\
&\quad - \sum_{i,l} \langle \mathsf{D}_iv, \mathsf{M}_{\partial_ma_{il}}\mathsf{D}_lu_1 \rangle \\
&= -\langle \mathsf{D}(\mathsf{D}_mv), \mathsf{M}_A\mathsf{D}u_1 \rangle \\
&\quad + \sum_{i,l} \langle v, \mathsf{D}_i(\mathsf{M}_{\partial_ma_{il}}\mathsf{D}_lu_1) \rangle
\end{aligned}
$$
이다. $\mathsf{D}_mv$는 $\partial_m\varphi \in C_c^\infty(V_1)$이 주는 원소이므로, $u_1$의 방정식에 의해 마지막 줄 앞의 항은 $-\langle \mathsf{D}_mv, f_1 - \mathsf{M}_{c_0}u_1 \rangle = \langle v, \mathsf{D}_m(f_1 - \mathsf{M}_{c_0}u_1) \rangle$이다. 따라서 $y$는 $V_1$에서 오른쪽이
$$
\begin{aligned}
f_2 &= \mathsf{D}_m(f_1 - \mathsf{M}_{c_0}u_1) \\
&\quad + \sum_{i,l} \mathsf{D}_i(\mathsf{M}_{\partial_ma_{il}}\mathsf{D}_lu_1)
\end{aligned}
$$
인 방정식 $-\operatorname{div}(A\operatorname{grad} y) = f_2$를 약한 꼴로 만족한다. 더 높은 차수의 소볼레프 공간과 연속성의 (1)의 (iv)에 의해 $\mathsf{M}_{c_0}u_1 \in \mathbf{H}^{k+1}(V_1)$이고 $\mathsf{M}_{\partial_ma_{il}}\mathsf{D}_lu_1 \in \mathbf{H}^{k+1}(V_1)$이므로 $f_2 \in \mathbf{H}^k(V_1)$이다. 귀납 가정을 $V_1$에서 $y$에 쓰면 $\operatorname{res}_Vy \in \mathbf{H}^{k+2}(V)$이다. $m$은 임의이므로 $\operatorname{res}_Vu \in \mathbf{H}^{k+3}(V)$이고, $V$도 임의이므로 $u \in \mathbf{H}^{k+3}_{\mathrm{loc}}(\Omega)$이다.

(ii) 더 높은 차수의 소볼레프 공간과 연속성의 (5)에 의해 $f$는 모든 $k$에서 $\mathbf{H}^k_{\mathrm{loc}}(\Omega)$의 원소이므로, (i)에 의해 $u$도 그렇다. 같은 항목의 (4)에 의해 $u = J_\Omega U$인 매끄러운 $U \in \mathcal{R}^2(\Omega)$가 정확히 하나 있다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)에 의해 방정식은 $\Omega$의 모든 점에서 성립한다.
:::

## 예시와 반례

:::example[경계까지 두 번 미분되지 않는 해]
평면의 원판 $B(0, 1)$에서 $x_2 = 0$이고 $x_1 \le 0$인 점을 모두 뺀 열린집합을 $\Omega$라 합니다. $\Omega$의 점을 $\rho > 0$, $-\pi < \theta < \pi$로 $(\rho\cos\theta, \rho\sin\theta)$라 쓰고
$$
U(x) = \rho^{1/2}\cos\frac{\theta}{2}
$$
로 둡니다. $U$는 $\Omega$ 위의 조화함수이고, 그래디언트의 길이의 제곱은 $\frac{1}{4\rho}$이므로 그 적분은 $\frac{\pi}{2}$입니다. 그러므로 $u = J_\Omega U \in \mathbf{H}^1(\Omega)$이고 $u$는 $-\operatorname{lap} u = 0$을 약한 꼴로 만족합니다. (4)의 말대로 $U$는 매끄럽습니다. 그러나 $(\partial_1\partial_1U)^2 + (\partial_1\partial_2U)^2 = \frac{1}{16\rho^3}$이고 이것의 $\Omega$ 위의 적분은 유한하지 않으므로 $u \notin \mathbf{H}^2(\Omega)$입니다. (3)이 안쪽의 열린집합 $V$에 대한 말인 까닭입니다.
:::

:::counterexample[계수가 뛰면 (3)이 성립하지 않는다]
$n = 1$, $\Omega = (-1, 1)$이고 $\gamma$는 $x \le 0$에서 $1$, $x > 0$에서 $2$라 합니다. $U(x) = x$($x \le 0$), $U(x) = \frac{x}{2}$($x > 0$)이면 $0$이 아닌 모든 점에서 $\gamma U' = 1$이므로, $u = J_\Omega U$는 $-(\gamma u')' = 0$을 약한 꼴로 만족합니다. $\mathsf{D}_1u$를 주는 함수는 $0$에서 $1$에서 $\frac{1}{2}$로 뜁니다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (4)의 (ii)에 의해 이런 원소는 약한 도함수가 없으므로, $0$을 포함하는 어떤 열린구간 $V$에서도 $\operatorname{res}_Vu \notin \mathbf{H}^2(V)$입니다.
:::

:::counterexample[누르는 수가 V 에 따라 달라지면 (2)를 쓸 수 없다]
$n = 1$, $\Omega = (0, 1)$이고 $u$는 $x$에서의 값이 $\sqrt{x}$인 함수가 주는 원소라 합니다. 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V$마다 작은 $|h|$에서 $\lVert \Delta_{h,1}u \rVert$를 누르는 수 $C_V$는 있습니다. 그러나 도함수 $\frac{1}{2\sqrt{x}}$의 제곱의 적분은 유한하지 않으므로 $\mathsf{D}_1u$는 없습니다.
:::

## 확인 질문

:::check[(3)의 증명에서 왜 먼저 잘라 내는가?]
$u$를 그대로 옮기면 영역 밖으로 나가는 부분이 생기고, $\Delta_{h,j}u$의 차분몫은 경계에서 $0$인 시험 원소가 아닙니다. $\eta$를 곱하면 $\Omega$에 포함되는 콤팩트 집합 밖에서 $0$인 원소가 되어 마음대로 옮길 수 있습니다. 대신 오른쪽에 $u$와 $\mathsf{D}u$가 든 항이 생기는데, 이 항들은 이미 $\mathbf{L}^2(\Omega)$의 원소입니다.
:::

:::check[f 가 연속인 함수로 주어지면 (3)에서 해가 두 번 연속미분가능하다고 말할 수 있는가?]
말할 수 없습니다. (3)이 주는 것은 안쪽에서 두 번째 약한 도함수가 $\mathbf{L}^2(V)$에 있다는 것뿐입니다. [[weak-solutions-near-smooth-data|오른쪽 변이 매끄러운 곳의 약한 해]]의 반례에서는 평면에서 오른쪽이 연속인데 두 번째 도함수가 한 점에서 끝없이 커집니다.
:::
