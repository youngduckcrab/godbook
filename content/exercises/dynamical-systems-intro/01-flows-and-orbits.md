---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.2절 The flow of an autonomous equation, Problem 6.2 (p.191) — 문제 '$y' = \\exp(-y)$의 흐름과 그 정의역'과 같은 종류(한 변수 자율 방정식의 흐름을 식으로 구하기. 거기서는 오른쪽 변이 $x^2$이다)"
  - ref: teschl-ode-dynamical-systems
    loc: "6.3절 Orbits and invariant sets, Problem 6.7 (p.196) — 문제 '한 변수 방정식의 ω-극한집합'과 같은 종류(두 근 사이에서 출발한 해의 궤도와 극한집합을 묻는다)"
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Problem 7.9 (p.227) — 문제 '한 변수 방정식의 ω-극한집합'과 같은 발상($\\mathbb{R}^1$에서의 푸앵카레–벤딕손 정리를 찾아 증명하기)"
added: 2026-12-23
---

:::exercise[$y' = \exp(-y)$의 흐름과 그 정의역]
모든 실수 $y$에서 $g(y) = \exp(-y)$라 하고 한 변수 자율 방정식 $y' = g(y)$를 생각한다. 최대 해 $u_{y_0}$과 그 정의역 $I_{y_0}$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이다.

1. 모든 실수 $y_0$에서 $I_{y_0} = \{t \in \mathbb{R} : -\exp(y_0) < t\}$이고 $u_{y_0}(t) = \ln(t + \exp(y_0))$임을 보여라.
2. $s \in I_{y_0}$이고 $y_1 = u_{y_0}(s)$일 때 $I_{y_1} = \{t \in \mathbb{R} : s + t \in I_{y_0}\}$이고 이 집합의 모든 $t$에서 $u_{y_1}(t) = u_{y_0}(s + t)$임을 1의 식으로 직접 확인하여라.
3. 모든 실수 $y_0$에서 $I_{y_0}$에 드는 실수 $t$ 전체의 집합을 구하여라.
:::

:::solution
**1.** [[exponential-function|지수함수]]의 (3)과 [[chain-rule|연쇄 법칙]]에 의해 $g$는 연속미분가능하므로 평형점과 점근 안정의 (4)를 $J = \mathbb{R}$에 쓸 수 있다((4)의 (v)). $c = \exp(y_0)$이라 하면 $c$는 양수이다. $P = \{t \in \mathbb{R} : -c < t\}$는 $0$을 품는 구간이고, $t \in P$에서 $u(t) = \ln(t + c)$라 하면 [[natural-logarithm|자연로그]]의 (2)와 연쇄 법칙에 의해
$$
\begin{aligned}
u'(t) &= (t + c)^{-1} \\
&= \exp(-\ln(t + c)) \\
&= \exp(-u(t))
\end{aligned}
$$
이다. 가운데 등호는 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)이다. $u(0) = \ln(\exp(y_0)) = y_0$이므로 [[maximal-solution|최대 해]]의 (5)에 의해 $P \subseteq I_{y_0}$이고 $P$에서 $u_{y_0} = u$이다.

거꾸로 $t \in I_{y_0}$에서 $w(t) = \exp(u_{y_0}(t)) - t$라 하면
$$
\begin{aligned}
w'(t) &= \exp(u_{y_0}(t)) \\
&\quad \cdot \exp(-u_{y_0}(t)) - 1 \\
&= 0
\end{aligned}
$$
이다(지수함수의 (5)). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $w$는 상수이고 그 값은 $w(0) = c$이다. 따라서 모든 $t \in I_{y_0}$에서 $t + c = \exp(u_{y_0}(t)) > 0$, 곧 $t \in P$이다. 그러므로 $I_{y_0} = P$이다.

**2.** $\exp(y_1) = \exp(\ln(s + \exp(y_0))) = s + \exp(y_0)$이다. 1에 의해 $t \in I_{y_1}$인 것은 정확히 $-s - \exp(y_0) < t$일 때, 곧 $-\exp(y_0) < s + t$일 때이고, 이것은 $s + t \in I_{y_0}$이라는 말이다. 이때
$$
\begin{aligned}
u_{y_1}(t) &= \ln(t + s + \exp(y_0)) \\
&= u_{y_0}(s + t)
\end{aligned}
$$
이다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)를 식으로 본 것이다.

**3.** $0 \le t$이면 모든 $y_0$에서 $-\exp(y_0) < 0 \le t$이므로 $t \in I_{y_0}$이다. $t < 0$이면 $y_0 = \ln(-t)$로 둔다. $-\exp(y_0) = t$이므로 $t \notin I_{y_0}$이다. 따라서 구하는 집합은 $\{t \in \mathbb{R} : 0 \le t\}$이다. 음수인 $t$는 아무리 $0$에 가까워도 모든 해에 통하지 않는다.
:::

:::exercise[오른쪽 변에 양수를 곱한 방정식]
$U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다고 하자. $x' = f(x)$의 $x$에서 출발한 최대 해를 $\varphi_x : I_x \to \mathbb{R}^n$이라 하고, $c$를 양수라 하자.

1. $cf$도 그 가정을 만족하고, $x' = cf(x)$의 $x$에서 출발한 최대 해는 $\{t \in \mathbb{R} : ct \in I_x\}$에서 정의되고 $t$에서의 값이 $\varphi_x(ct)$인 함수임을 보여라.
2. $x$의 궤도는 두 방정식에서 같은 집합임을 보여라. 또 양수 $T$가 $\varphi_x$의 주기인 것은 정확히 $T/c$가 $x' = cf(x)$의 $x$에서 출발한 최대 해의 주기일 때임을 보여라.
3. $0 \le t$인 모든 실수 $t$가 $I_x$에 들면 $\omega_{cf}(x) = \omega_f(x)$임을 보여라.
4. 상수 $c$ 대신 값이 양수인 함수를 곱하면 "모든 시각에서 해가 있다"는 성질이 없어질 수 있음을, $J = \mathbb{R}_{>0}$ 위의 두 방정식 $y' = y$와 $y' = y \cdot y$로 보여라.
:::

:::solution
**1.** $cf$는 연속이고, $f$가 콤팩트 부분집합 $K$에서 상수 $L$로 립시츠이면 $cf$는 $K$에서 상수 $cL$로 립시츠이므로 가정을 만족한다. $I^c = \{t \in \mathbb{R} : ct \in I_x\}$는 $0$을 품는 구간이다. $t \in I^c$에서 $\gamma(t) = \varphi_x(ct)$라 하면 성분마다 [[chain-rule|연쇄 법칙]]을 써서 $\gamma'(t) = c\varphi_x'(ct) = cf(\gamma(t))$이고 $\gamma(0) = x$이다. $x' = cf(x)$의 $x$에서 출발한 최대 해를 $\psi : I' \to \mathbb{R}^n$이라 하면 [[maximal-solution|최대 해]]의 (2)에 의해 $I^c \subseteq I'$이고 $I^c$에서 $\psi = \gamma$이다.

같은 말을 $cf$와 양수 $1/c$에 쓰면, $\{t : t/c \in I'\}$에서 정의되고 값이 $\psi(t/c)$인 함수는 $x' = f(x)$의 해이므로 이 구간은 $I_x$에 포함된다. $t \in I'$이면 $ct$가 그 구간에 들므로 $ct \in I_x$, 곧 $t \in I^c$이다. 따라서 $I' = I^c$이다.

**2.** $t$가 $I^c$를 움직일 때 $ct$는 $I_x$ 전체를 움직이므로($s \in I_x$이면 $s/c \in I^c$이다) $\{\varphi_x(ct) : t \in I^c\} = \{\varphi_x(s) : s \in I_x\}$이다. $T$가 양수이면 $T/c$도 양수이고, $T/c \in I^c$인 것은 정확히 $T \in I_x$일 때이며, 그때 $\psi(T/c) = \varphi_x(T)$이다. 그러므로 $\psi(T/c) = x$인 것은 정확히 $\varphi_x(T) = x$일 때이다.

**3.** $0 \le t$이면 $0 \le ct$이므로 $ct \in I_x$이고 $t \in I^c$이다. 따라서 $\omega_{cf}(x)$가 정의된다. $y \in \omega_f(x)$이고 $0 \le T$이며 $\varepsilon$이 양수라 하자. [[omega-limit-set|ω-극한집합]]의 정의에 의해 $cT \le s$이고 $\lVert \varphi_x(s) - y \rVert < \varepsilon$인 $s$가 있다. $t = s/c$라 하면 $T \le t$이고 $\lVert \psi(t) - y \rVert < \varepsilon$이므로 $y \in \omega_{cf}(x)$이다. $f = (1/c)(cf)$이므로 두 방정식의 자리를 바꾸면 반대쪽 포함도 나온다.

**4.** $y' = y$는 [[flow-examples|흐름의 예]]의 (4)를 $n = 1$, $\lambda_1 = 1$에 쓰면 $\mathbb{R}$에서 $y_0\exp(t)$를 해로 갖는다. $0 < y_0$이면 그 값이 늘 양수이므로, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (ii)에 의해 $J$ 위의 방정식으로 보아도 최대 구간은 $\mathbb{R}$이다. 한편 흐름의 예의 (1)과 자율 연립 방정식의 흐름의 (8)의 (ii)에 의해 $J$ 위의 $y' = y^2$의 최대 구간은 $\{t \in \mathbb{R} : ty_0 < 1\}$에 포함된다. $1/y_0$이 여기에 들지 않으므로 $0$ 이상인 모든 시각에서 있는 해가 없다. 뒤의 방정식은 앞의 방정식의 오른쪽 변에 $J$에서 양수인 함수 $h(y) = y$를 곱한 것이다. 1의 증명은 시각을 일정한 비율로 바꾸는 것이었고, $h$가 상수가 아니면 그 비율이 자리마다 다르다.
:::

:::exercise[두 평면을 다른 빠르기로 돌리는 방정식]
$x \in \mathbb{R}^4$에서 $f(x) = (-2x_2,\ 2x_1,\ -3x_4,\ 3x_3)$이라 하자.

1. 모든 $x$에서 $I_x = \mathbb{R}$이고
   $$
   \begin{aligned}
   \varphi_x(t) = (&x_1\cos 2t - x_2\sin 2t, \\
   &x_1\sin 2t + x_2\cos 2t, \\
   &x_3\cos 3t - x_4\sin 3t, \\
   &x_3\sin 3t + x_4\cos 3t)
   \end{aligned}
   $$
   임을 보여라.
2. $x \ne 0$이면 $\varphi_x$가 주기해임을 보이고, 가장 작은 주기를 $x$에 따라 구하여라.
3. $x = (1, 0, 1, 0)$이라 하고 $A = \{y \in \mathbb{R}^4 : y_1^2 + y_2^2 = 1,\ y_3^2 + y_4^2 = 1\}$이라 하자. $\omega_f(x) \subseteq A$이지만 $\omega_f(x) \ne A$임을 보여라.
:::

:::solution
"회전 (5)"는 [[flow-examples|흐름의 예]]의 (5)이고, $p \in \mathbb{R}^2$에 대하여 $\rho_p(s) = (p_1\cos s - p_2\sin s,\ p_1\sin s + p_2\cos s)$라 하자. 회전 (5)에 의해 $\rho_p$는 $(-x_2, x_1)$으로 정한 방정식의 $p$에서 출발한 최대 해이다.

**1.** $f$는 선형사상이므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)에 의해 가정을 만족하고 $I_x = \mathbb{R}$이다. 오른쪽 식을 $\gamma(t)$라 하자. 앞의 두 성분은 $\rho_{(x_1, x_2)}(2t)$이고 뒤의 두 성분은 $\rho_{(x_3, x_4)}(3t)$이다. [[chain-rule|연쇄 법칙]]에 의해 $\gamma_1' = -2\gamma_2$, $\gamma_2' = 2\gamma_1$, $\gamma_3' = -3\gamma_4$, $\gamma_4' = 3\gamma_3$이고 $\gamma(0) = x$이므로, [[maximal-solution|최대 해]]의 (2)에 의해 $\gamma = \varphi_x$이다.

**2.** $f(x) = 0$이면 $x = 0$이므로 $x \ne 0$은 평형점이 아니다. $p = (x_1, x_2)$, $q = (x_3, x_4)$라 하자. $\varphi_x(t) = x$인 것은 정확히 $\rho_p(2t) = p$이고 $\rho_q(3t) = q$일 때이다. 회전 (5)에 의해 $p \ne 0$이면 앞의 등식은 $2t \in 2\pi\mathbb{Z}$와 같고, $q \ne 0$이면 뒤의 등식은 $3t \in 2\pi\mathbb{Z}$와 같다. $p = 0$이거나 $q = 0$이면 그 등식은 늘 성립한다.

- $p \ne 0$, $q = 0$이면 $t \in \pi\mathbb{Z}$이므로 가장 작은 주기는 $\pi$이다.
- $p = 0$, $q \ne 0$이면 $3t \in 2\pi\mathbb{Z}$이므로 가장 작은 주기는 $2\pi/3$이다.
- $p \ne 0$, $q \ne 0$이면 $t = \pi j$이고 $3t = 2\pi k$인 정수 $j$, $k$가 있어야 한다. $3j = 2k$이므로 $j$는 짝수이고 $t \in 2\pi\mathbb{Z}$이다. 거꾸로 $t \in 2\pi\mathbb{Z}$이면 두 등식이 모두 성립한다. 가장 작은 주기는 $2\pi$이다.

**3.** 2에 의해 $\varphi_x$의 주기가 있으므로 [[omega-limit-set|ω-극한집합]]의 (6)에 의해 $\omega_f(x)$는 $x$의 궤도이다. 1의 식에서 $\varphi_x(t) = (\cos 2t, \sin 2t, \cos 3t, \sin 3t)$이므로 궤도는 $A$에 포함된다([[cosine-and-sine|코사인과 사인]]의 (4)).

$y = (1, 0, 0, 1)$은 $A$의 원소이다. $\varphi_x(t) = y$라 하면 $\cos 2t = 1$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $2t \in 2\pi\mathbb{Z}$, 곧 $t \in \pi\mathbb{Z}$이다. 그러면 $3t \in \pi\mathbb{Z}$이고 같은 항목의 (5)에 의해 $\sin 3t = 0$이 되어 $\sin 3t = 1$과 어긋난다. 따라서 $y \notin \omega_f(x)$이다. 앞의 두 성분만 보면 단위원 전체를 돌고 뒤의 두 성분만 보아도 그렇지만, 둘이 함께 놓일 수 있는 자리는 정해져 있다.
:::

:::exercise[불변집합의 내부와 경계]
$U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하며 $M \subseteq U$라 하자. $\operatorname{Int} M$은 $\mathbb{R}^n$에서의 [[interior-and-closure|내부]]이다.

1. $\operatorname{Int} M = U - \bigl(\overline{U - M} \cap U\bigr)$임을 보여라.
2. $M$이 앞쪽 불변이면 $\operatorname{Int} M$도 앞쪽 불변이고, $M$이 불변이면 $\operatorname{Int} M$도 불변임을 보여라.
3. $M$이 불변이면 $(\overline{M} \cap U) - \operatorname{Int} M$도 불변임을 보여라.
4. 3에서 "불변"을 두 곳 모두 "앞쪽 불변"으로 바꾸면 거짓이 되는 예를 들어라.
:::

:::solution
**1.** $x \in U$라 하자. $x \in \operatorname{Int} M$이면 $M$에 포함되는 열린집합 $\operatorname{Int} M$이 $x$를 품고 $U - M$과 만나지 않는다. $\mathbb{R}^n - \operatorname{Int} M$은 $U - M$을 포함하는 닫힌집합이므로 $x \notin \overline{U - M}$이다. 거꾸로 $x \notin \overline{U - M}$이면 $U \cap (\mathbb{R}^n - \overline{U - M})$은 $x$를 품는 열린집합이고 $U - M$과 만나지 않으므로 $M$에 포함된다. 내부와 폐포의 (2)에 의해 $x \in \operatorname{Int} M$이다. $\operatorname{Int} M \subseteq M \subseteq U$이므로 등식이 성립한다.

**2.** "불변 (n)"은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 번호이다. $M$이 $x' = f(x)$에 대하여 앞쪽 불변이라 하자. 불변 (2)의 (ii)에 의해 $U - M$은 $x' = -f(x)$에 대하여 앞쪽 불변이다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (6)에 의해 $-f$도 가정을 만족하므로, 불변 (3)을 $-f$에 쓰면 $\overline{U - M} \cap U$도 $x' = -f(x)$에 대하여 앞쪽 불변이다. 다시 불변 (2)의 (ii)와 1에 의해 그 여집합 $\operatorname{Int} M$은 $x' = f(x)$에 대하여 앞쪽 불변이다.

$M$이 불변이면 불변 (1)의 (라)에 의해 $f$와 $-f$ 모두에 대하여 앞쪽 불변이다. 방금 보인 것을 $f$와 $-f$에 각각 쓰면 $\operatorname{Int} M$도 그렇고, 다시 (라)에 의해 불변이다.

**3.** 불변 (3)에 의해 $\overline{M} \cap U$는 불변이고, 2와 불변 (2)의 (ii)에 의해 $U - \operatorname{Int} M$은 불변이다. $(\overline{M} \cap U) - \operatorname{Int} M$은 이 둘의 교집합이므로 불변 (2)의 (i)에 의해 불변이다.

**4.** $n = 1$, $U = \mathbb{R}^1$, $f(x) = -x$이고 $M = \{ye_1 : -1 \le y \le 1\}$이라 하자. [[flow-examples|흐름의 예]]의 (4)에 의해 $\varphi_x(t) = \exp(-t)x$이고, $0 \le t$이면 $0 < \exp(-t) \le 1$이므로 $M$은 앞쪽 불변이다. $M$은 닫힌집합이고 $\operatorname{Int} M = \{ye_1 : -1 < y < 1\}$이므로 $(\overline{M} \cap U) - \operatorname{Int} M = \{e_1, -e_1\}$이다. $\varphi_{e_1}(1) = \exp(-1)e_1$은 이 집합에 들지 않으므로 이 집합은 앞쪽 불변이 아니다.
:::

:::exercise[한 변수 방정식의 ω-극한집합]
구간 $J$와 $g : J \to \mathbb{R}$가 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 가정을 만족하고 $y_0 \in J$라 하자. $f_g$, $U_J$, $u_{y_0}$, $I_{y_0}$은 그 항목의 것이고 $x = y_0e_1$이라 하자.

1. $x' = f_g(x)$의 해 $\varphi_x$는 주기해가 아님을 보여라.
2. $I_{y_0}$이 위로 유계가 아니면, $\omega_{f_g}(x)$는 공집합이거나 $y' = g(y)$의 평형점 $c$에 대한 $\{ce_1\}$임을 보여라.
3. $\omega_{f_g}(x)$가 공집합인 예를, $J$가 위로 유계인 것과 유계가 아닌 것으로 하나씩 들어라. 두 예에서 모두 $I_{y_0}$이 위로 유계가 아니어야 한다.
:::

:::solution
"단조 (n)"은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 번호이다. 평형점과 점근 안정의 (4)의 (ii)에 의해 $\varphi_x(t) = u_{y_0}(t)e_1$이다.

**1.** $g(y_0) = 0$이면 $x$는 평형점이므로 $\varphi_x$는 주기해가 아니다. $0 < g(y_0)$이면 $y_0$보다 큰 근이 있는지에 따라 단조 (2)의 (iii)이나 단조 (3)의 (ii)에 의해 $u_{y_0}$은 $0$ 이상인 시각에서 순증가이다. $T \in I_{y_0}$이 양수이면 $y_0 < u_{y_0}(T)$이므로 $T$는 주기가 아니다. $g(y_0) < 0$이면 단조 (4)에 의해 순감소이므로 같다.

**2.** $g(y_0) = 0$이면 [[omega-limit-set|ω-극한집합]]의 (6)에 의해 $\omega_{f_g}(x) = \{y_0e_1\}$이다.

$0 < g(y_0)$이라 하자. $y_0$보다 큰 근이 있으면 단조 (2)의 (i)과 (iv)에 의해 $u_{y_0}$은 $\infty$에서 어떤 근 $c$로 수렴하고, ω-극한집합의 (5)에 의해 $\omega_{f_g}(x) = \{ce_1\}$이다. 근이 없으면 단조 (3)의 (iii)에 의해 다음 가운데 하나이다($I_{y_0}$이 위로 유계가 아니므로 $\omega_{y_0}$은 $\infty$이다).

- $J$가 위로 유계이고 $u_{y_0}$이 $\infty$에서 $b = \sup J$로 수렴한다. $z \in U_J$에서의 값이 $z_1$인 함수는 연속이므로, ω-극한집합의 (7)에 의해 $ye_1 \in \omega_{f_g}(x)$이면 $y = b$이다. $J$에는 최댓값이 없어 $b \notin J$이므로 그런 $y \in J$는 없고 $\omega_{f_g}(x) = \emptyset$이다.
- $J$가 위로 유계가 아니고 $u_{y_0}$이 $\infty$에서 $\infty$로 발산한다. $y \in J$이면 $0 \le T$인 $T$가 있어 $T \le t$인 모든 $t$에서 $y + 1 < u_{y_0}(t)$이고, 이때 $\lVert \varphi_x(t) - ye_1 \rVert > 1$이므로 $ye_1 \notin \omega_{f_g}(x)$이다. 따라서 $\omega_{f_g}(x) = \emptyset$이다.

$g(y_0) < 0$이면 단조 (4)의 (i), (ii)를 써서 똑같이 한다. 근이 있으면 그 근으로 수렴하고, 없으면 $J$에 들지 않는 $\inf J$로 수렴하거나 $-\infty$로 발산한다.

**3.** $J = \mathbb{R}$, $g(y) = 1$이면 $u_0(t) = t$이고 최대 구간은 $\mathbb{R}$이다. 평형점이 없으므로 2에 의해 $\omega_{f_g}(0) = \emptyset$이다.

$J$가 위로 유계인 예로 $J = \{y \in \mathbb{R} : y < 0\}$, $g(y) = -y$를 잡는다. $y_0 < 0$이면 $\mathbb{R}$ 위의 방정식의 해는 [[flow-examples|흐름의 예]]의 (4)에 의해 $y_0\exp(-t)$이고 값이 늘 음수이므로, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (ii)에 의해 $J$ 위의 방정식의 최대 구간도 $\mathbb{R}$이다. $J$에는 $g$의 근이 없으므로 2에 의해 $\omega_{f_g}(x) = \emptyset$이다.
:::

:::exercise[원점을 중심으로 하는 고리의 불변성]
$f$는 [[limit-cycle-example|단위원으로 다가가는 해]]의 것이고, $0 < a \le b$인 실수 $a$, $b$에 대하여 $K = \{x \in \mathbb{R}^2 : a \le \lVert x \rVert \le b\}$라 하자.

1. $K$가 $x' = f(x)$에 대하여 앞쪽 불변인 것은 정확히 $a \le 1 \le b$일 때임을 보여라.
2. $K$가 불변인 것은 정확히 $a = b = 1$일 때임을 보여라.
:::

:::solution
"고리 (n)"은 [[limit-cycle-example|단위원으로 다가가는 해]]의 번호이다. $x \ne 0$이고 $r = \lVert x \rVert$라 하면 고리 (2), (3)에 의해 $t \in I_x$에서
$$
\begin{aligned}
\lVert \varphi_x(t) \rVert^2 &= \frac{r^2}{q_x(t)}, \\
q_x(t) &= r^2 + (1 - r^2)\exp(-2t)
\end{aligned}
$$
이다.

**1.** $a \le 1 \le b$이고 $x \in K$, $0 \le t$라 하자. $\theta = \exp(-2t)$라 하면 $0 < \theta \le 1$이고 $q_x(t) = (1 - \theta)r^2 + \theta$이므로 $q_x(t)$는 $r^2$과 $1$ 사이에 있다. $r \le 1$이면 $r^2 \le q_x(t) \le 1$이므로 $r^2 \le \lVert \varphi_x(t) \rVert^2 \le 1$이고, $1 \le r$이면 $1 \le q_x(t) \le r^2$이므로 $1 \le \lVert \varphi_x(t) \rVert^2 \le r^2$이다. 어느 경우나 $a \le \lVert \varphi_x(t) \rVert \le b$이다. 따라서 $K$는 앞쪽 불변이다.

거꾸로 $1 < a$이거나 $b < 1$이라 하고 $x = (a, 0) \in K$라 하자. 고리 (3)에 의해 $\lVert \varphi_x(t) \rVert$는 $\infty$에서 $1$로 수렴하고, 고리 (2)에 의해 $0$ 이상인 모든 시각에서 해가 있다. $1$은 $a$ 이상 $b$ 이하인 실수의 집합에 들지 않고 이 집합은 닫힌구간이므로, 충분히 큰 $t$에서 $\varphi_x(t) \notin K$이다. 따라서 $K$는 앞쪽 불변이 아니다.

**2.** $a = b = 1$이면 $K$는 고리의 $S$이고, 고리 (4)에 의해 $S$의 점의 궤도는 $S$이므로 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (5)의 (i)에 의해 $K$는 불변이다.

거꾸로 $K$가 불변이라 하자. 불변이면 앞쪽 불변이므로 1에 의해 $a \le 1 \le b$이다.

$a < 1$이라 하고 $x = (a, 0)$이라 하자. 고리 (2)에 의해 $I_x = \mathbb{R}$이고, $1 < \exp(2)$이므로 $q_x(-1) = a^2 + (1 - a^2)\exp(2) > 1$이다. 따라서 $\lVert \varphi_x(-1) \rVert < a$이고 $\varphi_x(-1) \notin K$이다. 이것은 불변이라는 것과 어긋나므로 $a = 1$이다.

$1 < b$라 하고 $x = (b, 0)$이라 하자. $K$는 닫힌 유계집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, 자율 연립 방정식의 불변집합의 (4)에 의해 $I_x = \mathbb{R}$이어야 한다. 그런데 $\exp(-2t) = b^2/(b^2 - 1)$인 $t$에서 $q_x(t) = 0$이므로 고리 (2)에 의해 이 $t$는 $I_x$에 들지 않는다. 모순이므로 $b = 1$이다.
:::
