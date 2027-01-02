---
title: 막과 소리와 전자기장의 모형
title_en: Models of the Wave Equation for Membranes, Sound and Electromagnetic Fields
aliases: [선형 음향계, 음향 방정식, 소리의 파동방정식, 막의 진동의 모형, 속도 퍼텐셜, 진공의 전자기파, linear acoustics, acoustic system, velocity potential, vibrating membrane, electromagnetic waves]
kind: proposition
field: partial-differential-equations
msc: ["35L05", "35Q60", "76Q05", "74K15"]
level: grad
summary: 세 가지 물리 모형의 식에서 파동방정식을 얻는다. 압력과 속도의 일계 연립방정식에서 압력이 파동방정식을 만족하고, 막의 작용의 첫 변분이 0 인 것이 파동방정식과 같으며, 전하와 전류가 없는 맥스웰 방정식에서 전기장과 자기장의 성분이 저마다 파동방정식을 만족한다.
requires: [wave-equation-in-several-dimensions, symmetry-of-mixed-partial-derivatives, second-partial-derivatives, k-times-continuously-differentiable, continuously-differentiable-map, derivative, derivative-and-monotonicity, vector-fields-and-forms, classical-and-weak-solutions, square-integrable-functions-on-an-open-set, integral-on-an-open-set, smooth-bump-functions, maxwell-equations, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, interval, heine-borel-in-rn, finite-sum-of-reals]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.14.5절 Sound waves in liquids and gases, 식 (2.139)–(2.147) (pp.223–225)"
    checked: original
    note: "출처는 압축성 유체의 식에서 작은 양끼리의 곱을 버려 식 (2.145), (2.146)을 얻고, 둘에서 속도를 없애 압력의 파동방정식 (2.147)을 얻는다. 그 두 식이 γp₀ = ϱ₀c² 로 쓴 이 항목의 음향계이고, 속도를 없애는 계산이 (1)의 (i)이다. 작은 항을 버리는 것은 증명이 아니라 모형을 정하는 일이므로 이 항목은 음향계를 정의로 두고 시작한다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.14.3절 Waves on a membrane, 식 (2.129) (p.221); 2.14.4절, 식 (2.130)–(2.137) (pp.221–223); 2.14.9절 Electromagnetic waves, 식 (2.168), (2.169) (p.231)"
    checked: original
    note: "막의 방정식을 출처는 응력과 운동 법칙에서 얻고, 이 항목의 (3)은 작용의 첫 변분으로 얻는다. 2.14.4절은 지진파의 음향 모형으로, 압력의 기울기와 속도의 발산을 잇는 두 식에서 압력의 방정식을 얻는 계산이 (1)의 (i)과 같다. 전자기장에서 출처는 회전을 한 번 더 취해 두 파동방정식을 얻는다. 이 항목의 (4)는 같은 결과를 이미 증명한 맥스웰 방정식 항목에서 가져온다."
  - ref: jakobsen-introduction-to-pdes
    loc: "3.5절, 식 (40)과 그 아래 (p.19); 6.1절, 식 (63) (p.51)"
    checked: original
    note: "p.19 는 줄에서 속도 √(T/ρ) 의 방정식을 얻고, 막과 고체의 작은 진동도 2차원과 3차원의 파동방정식으로 이어진다고 적는다. p.51 은 전하와 전류가 없는 맥스웰 방정식에서 회전을 취해 전기장의 파동방정식을 얻는다. (4)의 전기장 부분과 같은 결과이다."
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "1.3절 The Concept of Wavelike Propagation (p.11)"
    checked: original
    note: "공기의 소리를 회전이 없고 열이 오가지 않는 운동으로 보고, 파동방정식을 만족하는 속도 퍼텐셜의 세 편도함수가 공기의 속도라고 적는다. (2)에서 v = grad φ 로 두는 것과 같다."
  - ref: dionne-partial-differential-equations
    loc: "머리말의 Wave equation 절, preface.tex:101–197"
    checked: original
    note: "줄의 방정식을 운동 법칙에서 얻고, 북의 막도 비슷하게 속도 √(T/ρ) 의 2차원 방정식을 만족한다고 적는다. (3)의 속도와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$와 $\rho_0$은 양의 실수이며 $W$는 $\mathbb{R}^{n+1}$의 [[open-set-in-metric-space|열린집합]]이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$과 파동방정식의 해는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. $\mathbb{R}^n$에 값을 갖는 $v = (v_1, \dots, v_n)$에서 $\partial_tv$는 성분마다 취한다. [[second-partial-derivatives|두 번]], [[k-times-continuously-differentiable|세 번]] 연속미분가능도 성분마다 말한다.

**선형 음향계.** 연속미분가능한 $p : W \to \mathbb{R}$와 $v : W \to \mathbb{R}^n$이 $W$에서
$$
\begin{aligned}
\partial_tp &= -\rho_0c^2\operatorname{div} v, \\
\rho_0\,\partial_tv &= -\operatorname{grad} p
\end{aligned}
$$
를 만족할 때 $(p, v)$를 **선형 음향계**(linear acoustic system)의 해라 한다. $\rho_0$은 가만히 있는 매질의 밀도, $p$는 가만히 있을 때의 압력에서 벗어난 양, $v$는 매질의 속도를 나타낸다.

**막의 작용.** $\rho, \mathcal{T} > 0$이고 $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 열린집합, $J$가 열린구간이며 $W = \Omega \times J$라 하자. 연속미분가능한 $w : W \to \mathbb{R}$에 대하여
$$
\mathcal{L}(w) = \frac{\rho}{2}(\partial_tw)^2 - \frac{\mathcal{T}}{2}\lVert \operatorname{grad} w \rVert^2
$$
로 둔다. $\rho$는 막의 면밀도, $\mathcal{T}$는 장력이고, 첫 항은 운동에너지의 밀도, 둘째 항은 기울기가 작은 막이 늘어나며 얻는 에너지의 밀도를 나타낸다. 두 번 연속미분가능한 $u : W \to \mathbb{R}$와 $\varphi \in C_c^\infty(W)$([[square-integrable-functions-on-an-open-set|콤팩트 집합 밖에서 0 인 매끄러운 함수]])에 대하여 $\mathcal{L}(u + \varepsilon\varphi) - \mathcal{L}(u)$는 연속이고 $W$에 포함되는 콤팩트 집합 밖에서 $0$이다. 그 [[integral-on-an-open-set|적분]]을
$$
S_{u,\varphi}(\varepsilon) = \int_W \bigl(\mathcal{L}(u + \varepsilon\varphi) - \mathcal{L}(u)\bigr)
$$
로 쓴다. 모든 $\varphi \in C_c^\infty(W)$에서 $S_{u,\varphi}$의 $0$에서의 미분계수가 $0$일 때 $u$에서 **작용의 첫 변분이 $0$이다**라고 한다.

다음이 성립한다.

1. (**소리**) $(p, v)$가 $W$에서 선형 음향계의 해이고 $p$와 $v$가 두 번 연속미분가능하다고 하자.
   - (i) $p$는 $W$에서 속도 $c$의 파동방정식의 해이다.
   - (ii) $W$에서 모든 $i, j \in \{1, \dots, n\}$에 대하여 $\partial_t(\partial_iv_j - \partial_jv_i) = 0$이다.
   - (iii) $W$의 모든 점에서 모든 $i$, $j$에 대하여 $\partial_iv_j = \partial_jv_i$이면 $v_1, \dots, v_n$도 저마다 파동방정식의 해이다. $W = \Omega \times J$이면($\Omega$는 열린집합, $J$는 열린구간) 어떤 $t_1 \in J$와 모든 $x \in \Omega$에서 $\partial_iv_j(x, t_1) = \partial_jv_i(x, t_1)$인 것으로 충분하다.
2. (**속도 퍼텐셜**) $\phi$가 $W$에서 속도 $c$의 파동방정식의 해이면, $p = -\rho_0\partial_t\phi$와 $v = \operatorname{grad} \phi$는 $W$에서 선형 음향계의 해이다. $\phi$가 세 번 연속미분가능하면 $p$와 $v$는 두 번 연속미분가능하다.
3. (**막**) $W = \Omega \times J$이고 $u : W \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $u$에서 작용의 첫 변분이 $0$인 것은 정확히 $u$가 $W$에서 속도 $\sqrt{\mathcal{T}/\rho}$의 파동방정식의 해일 때이다.
4. (**전자기장**) $n = 3$이고 $\widehat{W} = \{(t, x) : (x, t) \in W\}$는 $\mathbb{R}^{1+3}$의 열린집합이다. $F$가 $\widehat{W}$ 위의 두 번 연속미분가능한 전자기장이고 $(F, 0)$이 [[maxwell-equations|맥스웰 방정식]]을 만족하면, 전기장 $E$와 자기장 $B$의 여섯 성분 $b : \widehat{W} \to \mathbb{R}$마다 $(x, t)$에서의 값이 $b(t, x)$인 함수는 $W$에서 속도 $1$의 파동방정식의 해이다.
:::

:::english
Let $n$ be a natural number, $c$ and $\rho_0$ positive real numbers and $W$ an open subset of $\mathbb{R}^{n+1}$. Points $(x, t)$, the symbols $\partial_t$, $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$ and solutions of the wave equation are those of the entry on the wave equation in several dimensions. For $v = (v_1, \dots, v_n)$ with values in $\mathbb{R}^n$, $\partial_tv$ is taken componentwise, and so are two and three times continuous differentiability.

**The linear acoustic system.** Continuously differentiable $p : W \to \mathbb{R}$ and $v : W \to \mathbb{R}^n$ with $\partial_tp = -\rho_0c^2\operatorname{div} v$ and $\rho_0\,\partial_tv = -\operatorname{grad} p$ on $W$ form a solution $(p, v)$ of the **linear acoustic system**. Here $\rho_0$ stands for the density of the medium at rest, $p$ for the deviation from the pressure at rest and $v$ for the velocity of the medium.

**The action of a membrane.** Let $\rho, \mathcal{T} > 0$, let $\Omega \subseteq \mathbb{R}^n$ be open and nonempty, $J$ an open interval and $W = \Omega \times J$. For continuously differentiable $w : W \to \mathbb{R}$ put $\mathcal{L}(w) = \frac{\rho}{2}(\partial_tw)^2 - \frac{\mathcal{T}}{2}\lVert \operatorname{grad} w \rVert^2$. Here $\rho$ is the mass per unit area and $\mathcal{T}$ the tension; the first term stands for the density of kinetic energy and the second for the density of the energy stored when a membrane of small slope is stretched. For twice continuously differentiable $u : W \to \mathbb{R}$ and $\varphi \in C_c^\infty(W)$ the function $\mathcal{L}(u + \varepsilon\varphi) - \mathcal{L}(u)$ is continuous and vanishes outside a compact subset of $W$. Its integral is written $S_{u,\varphi}(\varepsilon)$. If the derivative of $S_{u,\varphi}$ at $0$ is $0$ for every $\varphi \in C_c^\infty(W)$, we say that the **first variation of the action vanishes** at $u$.

The following hold.

1. (Sound) Let $(p, v)$ be a solution of the linear acoustic system on $W$ with $p$ and $v$ twice continuously differentiable.
   - (i) $p$ is a solution of the wave equation with speed $c$ on $W$.
   - (ii) $\partial_t(\partial_iv_j - \partial_jv_i) = 0$ on $W$ for all $i, j \in \{1, \dots, n\}$.
   - (iii) If $\partial_iv_j = \partial_jv_i$ at every point of $W$ for all $i$, $j$, then each of $v_1, \dots, v_n$ is a solution of the wave equation as well. If $W = \Omega \times J$ with $\Omega$ open and $J$ an open interval, it suffices that $\partial_iv_j(x, t_1) = \partial_jv_i(x, t_1)$ for some $t_1 \in J$ and all $x \in \Omega$.
2. (Velocity potential) If $\phi$ is a solution of the wave equation with speed $c$ on $W$, then $p = -\rho_0\partial_t\phi$ and $v = \operatorname{grad} \phi$ form a solution of the linear acoustic system on $W$. If $\phi$ is three times continuously differentiable, then $p$ and $v$ are twice continuously differentiable.
3. (Membrane) Let $W = \Omega \times J$ and let $u : W \to \mathbb{R}$ be twice continuously differentiable. The first variation of the action vanishes at $u$ exactly when $u$ is a solution on $W$ of the wave equation with speed $\sqrt{\mathcal{T}/\rho}$.
4. (Electromagnetic field) Let $n = 3$. The set $\widehat{W} = \{(t, x) : (x, t) \in W\}$ is open in $\mathbb{R}^{1+3}$. If $F$ is a twice continuously differentiable electromagnetic field on $\widehat{W}$ and $(F, 0)$ satisfies Maxwell's equations, then for each of the six components $b : \widehat{W} \to \mathbb{R}$ of the electric field $E$ and the magnetic field $B$ the function with value $b(t, x)$ at $(x, t)$ is a solution on $W$ of the wave equation with speed $1$.
:::

## 직관

파동이 생기려면 두 가지가 있으면 됩니다. 벗어난 것을 되돌리는 힘과, 되돌아온 뒤에도 멈추지 않게 하는 관성입니다. 세 모형은 이 둘을 저마다 다른 것으로 채웁니다.

소리에서는 공기가 모여들면 압력이 오르고(첫째 식), 압력이 높은 쪽에서 낮은 쪽으로 공기가 가속됩니다(둘째 식). 밀도와 압력의 차이가 아주 작다고 보고 작은 양끼리의 곱을 버린 것이 선형 음향계입니다. 버려도 되는지는 실험이 답할 일이고, 이 항목의 증명은 버린 뒤의 식에서 시작합니다. 아주 큰 소리나 충격파에는 이 모형이 맞지 않습니다.

막에서는 장력이 되돌리는 힘이고 면밀도가 관성입니다. 장력이 셀수록, 막이 가벼울수록 빠르다는 것이 $\sqrt{\mathcal{T}/\rho}$에 나타납니다. 진공의 전자기장에는 흔들리는 물질이 없습니다. 자기장이 변하면 전기장이 감기고 전기장이 변하면 자기장이 감기는 것이 서로를 밀고 나갑니다.

모형마다 미지함수의 개수와 처음 식은 다르지만, 미지함수를 하나씩 떼어 보면 같은 방정식입니다. 그래서 파동방정식 하나를 풀면 세 곳에서 씁니다. 다만 (1)의 (iii)과 (4)는 거꾸로 읽으면 안 됩니다. 성분마다 파동방정식을 만족해도 처음의 연립방정식까지 만족하는 것은 아닙니다(아래 반례).

## 증명

:::idea
(1)과 (2)는 편미분의 순서를 바꾸는 계산이다. (3)은 첫 변분을 부분적분하여 방정식의 양쪽의 차와 시험함수의 곱의 적분으로 고친다. 모든 시험함수에서 그 적분이 $0$이면 차가 $0$이다.
:::

:::hint
(3)에서 시각도 좌표의 하나로 보고, $\mathbb{R}^{n+1}$의 벡터장 $(-\mathcal{T}\operatorname{grad} u,\ \rho\,\partial_tu)$에 경계의 항이 없는 부분적분을 쓴다.
:::

:::proof
편미분의 순서를 바꾸는 것은 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)이다.

**1의 증명.** (i) 첫째 식을 $t$로 미분하고 둘째 식을 쓰면
$$
\begin{aligned}
\partial_t\partial_tp &= -\rho_0c^2\sum_{j=1}^{n} \partial_j\partial_tv_j \\
&= c^2\sum_{j=1}^{n} \partial_j\partial_jp = c^2\operatorname{lap} p
\end{aligned}
$$
이다.

(ii) $\rho_0\partial_t\partial_iv_j = \partial_i(\rho_0\partial_tv_j) = -\partial_i\partial_jp$이고 이것은 $i$와 $j$를 바꾸어도 같다.

(iii) $\partial_iv_j = \partial_jv_i$이면 둘째 식을 $t$로 미분하고 첫째 식을 써서
$$
\begin{aligned}
\partial_t\partial_tv_j &= -\rho_0^{-1}\partial_j\partial_tp = c^2\,\partial_j\operatorname{div} v \\
&= c^2\sum_{i=1}^{n} \partial_i\partial_jv_i \\
&= c^2\sum_{i=1}^{n} \partial_i\partial_iv_j = c^2\operatorname{lap} v_j
\end{aligned}
$$
이다. $W = \Omega \times J$이면 (ii)와 [[derivative-and-monotonicity|도함수의 부호와 단조]]의 (1)에 의해 $\partial_iv_j - \partial_jv_i$는 $x$마다 $t$에 대하여 상수이므로, $t_1$에서 $0$이면 모든 $t$에서 $0$이다.

**2의 증명.** $\phi$는 두 번 연속미분가능하므로 $p$와 $v$는 연속미분가능하다. $\partial_tp = -\rho_0\partial_t\partial_t\phi = -\rho_0c^2\operatorname{lap} \phi = -\rho_0c^2\operatorname{div} v$이고, $\rho_0\partial_tv_j = \rho_0\partial_j\partial_t\phi = -\partial_jp$이다. 마지막 문장은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)이다.

**3의 증명.** $\varphi \in C_c^\infty(W)$라 하자. 제곱을 펼치면
$$
\begin{aligned}
&\mathcal{L}(u + \varepsilon\varphi) - \mathcal{L}(u) \\
&= \varepsilon\bigl(\rho\,\partial_tu\,\partial_t\varphi - \mathcal{T}\langle \operatorname{grad} u, \operatorname{grad} \varphi \rangle\bigr) \\
&\quad + \varepsilon^2\mathcal{L}(\varphi)
\end{aligned}
$$
이다. 세 함수는 모두 연속이고 콤팩트 집합 밖에서 $0$이므로 절대적분가능하고, $S_{u,\varphi}(\varepsilon)$은 $\varepsilon$의 이차식이다. 따라서
$$
\begin{aligned}
S_{u,\varphi}'(0) = \int_W \bigl(&\rho\,\partial_tu\,\partial_t\varphi \\
&- \mathcal{T}\langle \operatorname{grad} u, \operatorname{grad} \varphi \rangle\bigr)
\end{aligned}
$$
이다. 벡터장 $X = (-\mathcal{T}\partial_1u, \dots, -\mathcal{T}\partial_nu,\ \rho\,\partial_tu) : W \to \mathbb{R}^{n+1}$은 연속미분가능하고, $n + 1$개의 변수에 대한 발산은 $z = \rho\,\partial_t\partial_tu - \mathcal{T}\operatorname{lap} u$이다. $\mathbb{R}^{n+1}$의 열린집합 $W$에 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 쓰면 $S_{u,\varphi}'(0) = -\int_W \varphi z$이다.

$u$가 속도 $\sqrt{\mathcal{T}/\rho}$의 해이면 $z = 0$이므로 첫 변분이 $0$이다. 거꾸로 첫 변분이 $0$이고 어떤 점 $q \in W$에서 $z(q) \ne 0$이라 하자. $z$는 연속이므로 중심이 $q$인 닫힌 공 $C(q, s) \subseteq W$가 있어 그 위에서 $z$는 $0$이 아니고 부호가 같다. [[smooth-bump-functions|매끄러운 범프 함수]]의 (2)에 의해 $0$ 이상이고 $q$에서 양수이며 $C(q, s)$ 밖에서 $0$인 매끄러운 $\varphi$가 있다. $\varphi z$는 연속이고 부호가 하나이며 적분이 $0$이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 영함수이다. 이것은 $q$에서의 값과 어긋난다. 따라서 $z = 0$이다.

**4의 증명.** 맥스웰 방정식 항목의 (4)에 의해 $\widehat{W}$에서 $\partial_t\partial_tb = \operatorname{lap} b$이다. 좌표의 순서를 바꾼 함수의 편도함수는 편도함수의 좌표의 순서를 바꾼 것이므로 $W$에서도 두 번 연속미분가능하고 같은 식을 만족한다.
:::

## 예시와 반례

:::example[소리는 세로로 흔들린다]
$F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $\lVert \omega \rVert = 1$일 때 평면파 $\phi(x, t) = F(\langle x, \omega \rangle - ct)$를 (2)에 넣으면
$$
\begin{aligned}
p &= \rho_0c\,F'(\langle x, \omega \rangle - ct), \\
v &= F'(\langle x, \omega \rangle - ct)\,\omega
\end{aligned}
$$
입니다. 공기는 파동이 나아가는 방향 $\omega$로 앞뒤로 움직이고, $p = \rho_0c\,\langle v, \omega \rangle$이므로 앞으로 움직이는 곳에서 압력이 높습니다.
:::

:::example[빛은 가로로 흔들린다]
$F$가 위와 같을 때 시각을 첫 좌표로 쓴 $\mathbb{R}^{1+3}$에서
$$
\begin{aligned}
E &= (0,\ F(x_1 - t),\ 0), \\
B &= (0,\ 0,\ F(x_1 - t))
\end{aligned}
$$
로 둡니다. $\operatorname{div} E = \operatorname{div} B = 0$이고 $\operatorname{curl} E = (0, 0, F') = -\partial_tB$, $\operatorname{curl} B = (0, -F', 0) = \partial_tE$이므로 전하와 전류가 없는 맥스웰 방정식을 만족합니다. 전기장과 자기장은 나아가는 방향 $x_1$에 수직이고 서로도 수직입니다.
:::

:::counterexample[성분이 모두 파동이어도 맥스웰 방정식은 아닌 전기장]
$F(s) = \sin s$이고 $E = (F(x_1 - t), 0, 0)$, $B = 0$으로 두면 여섯 성분은 모두 속도 $1$의 파동방정식의 해입니다. 그러나 $\operatorname{div} E = \cos(x_1 - t)$가 $0$이 아니므로 전하가 없는 맥스웰 방정식을 만족하지 않습니다. 파동방정식은 맥스웰 방정식에서 나온 결과일 뿐이고, 거꾸로 가려면 $\operatorname{div} E = 0$ 같은 조건을 따로 확인해야 합니다.
:::

:::counterexample[소용돌이가 있으면 속도의 성분은 파동방정식을 만족하지 않는다]
$n = 2$에서 $p = 0$, $v(x, t) = (x_2^2, 0)$으로 둡니다. $\operatorname{div} v = 0$이고 $v$는 $t$에 따르지 않으므로 $(p, v)$는 선형 음향계의 해입니다. 그러나 $\partial_t\partial_tv_1 = 0$이고 $c^2\operatorname{lap} v_1 = 2c^2$입니다. (1)의 (ii)대로 $\partial_1v_2 - \partial_2v_1 = -2x_2$는 시각에 따라 변하지 않고 그 자리에 남아 있습니다. 소리로 퍼지는 것은 압력이고, 이 소용돌이는 퍼지지 않습니다.
:::

## 확인 질문

:::check[장력을 네 배로 하고 면밀도를 그대로 두면 막의 파동은 얼마나 빨라집니까?]
속도가 $\sqrt{\mathcal{T}/\rho}$이므로 두 배가 됩니다. 장력은 그대로 두고 면밀도를 네 배로 하면 절반이 됩니다.
:::

:::check[(3)에서 시험함수를 콤팩트 집합 밖에서 $0$인 것으로 잡은 까닭은 무엇입니까?]
두 가지입니다. $\mathcal{L}(u)$ 자체는 $W$에서 적분가능하지 않을 수 있지만 $\mathcal{L}(u + \varepsilon\varphi) - \mathcal{L}(u)$는 언제나 적분할 수 있습니다. 또 부분적분에서 경계의 항이 생기지 않습니다. 그래서 (3)은 막의 테두리에서 무슨 일이 일어나는지를 말하지 않습니다. 테두리의 조건은 따로 주어야 합니다.
:::
