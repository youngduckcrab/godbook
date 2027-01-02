---
title: 타원형 연산자의 최대 원리
title_en: The Maximum Principle for Elliptic Operators
aliases: [약한 최대 원리, 고른 타원성, 비교 원리, weak maximum principle, uniformly elliptic operator, comparison principle]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35J15", "35B51", "35B45"]
level: grad
summary: "계수가 유계이고 고르게 타원형인 이계 연산자에서, 영차 항의 계수가 0 이하이면 연산자의 값이 0 이상인 함수의 최댓값을 경계에서 누를 수 있다. 여기서 비교와 유일성, 해의 크기를 자료의 크기로 누르는 어림을 얻는다. 영차 항의 계수가 양수이면 거짓일 수 있고, 좁은 영역에서는 다시 성립한다."
requires: [open-set-in-metric-space, interior-and-closure, boundary, second-partial-derivatives, vector-fields-and-forms, maximum-principle-on-a-compact-set, second-derivative-test-in-rn, spectral-theorem, trace-of-product, first-dirichlet-eigenfunction, orthogonal-matrix, hessian-matrix]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.3절의 The maximum principle, Proposition 2.24(pp.48–49), Lemma 2.25(p.49); 1.2절의 Lemma 1.14(p.15)"
    checked: original
    note: "Proposition 2.24 는 일차 항과 영차 항이 없는 연산자에 대한 (1)이다. 먼저 부등호가 순부등호일 때 안쪽 최댓점의 헤세 행렬로 모순을 얻고, 첫째 좌표의 지수함수의 작은 배수를 더해 일반 경우로 넘어가는 증명이 이 항목과 같다. Lemma 2.25 는 (3)에 해당하며, 상수가 영역의 지름과 타원성의 상수로 정해진다고만 적는다. Lemma 1.14 는 라플라시안의 경우의 같은 어림을 첫째 좌표의 이차식을 견주는 함수로 써서 보인다."
  - ref: dionne-partial-differential-equations
    loc: "Strong Maximum Principle 소절, 반정부호 행렬의 곱의 대각합에 관한 명제, elliptic.tex:6425–6458; 영차 항이 있는 연산자의 해의 유일성, elliptic.tex:6686–6699"
    checked: original
    note: "대각합의 명제와 증명이 (1)의 증명에 쓴 것과 같다. 출처의 연산자는 발산꼴이고 이계 항 앞에 음의 부호가 있으므로 부등호가 이 항목과 반대이며, 출처에서 영차 항의 계수가 0 이상이라는 것이 이 항목의 c ≤ 0 이다. 출처는 계수의 연속미분가능성과 영역의 경계의 매끄러움을 가정하고, 유일성을 강한 최대 원리에서 끌어낸다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. $\Omega$는 연결이 아니어도 되고 경계가 매끄럽지 않아도 된다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이고, 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다. 실수 $t$에 대하여 $t^+ = \max\{t, 0\}$이다.

**연산자.** $i, j \in \{1, \dots, n\}$에 대하여 $a_{ij}, b_i, c : \Omega \to \mathbb{R}$는 유계인 함수이고 $a_{ij} = a_{ji}$이다. 연속이라고는 가정하지 않는다. 두 번 연속미분가능한 $u : \Omega \to \mathbb{R}$에 대하여
$$
\begin{aligned}
Lu &= \sum_{i,j=1}^na_{ij}\,\partial_i\partial_ju \\
&\quad + \sum_{i=1}^nb_i\,\partial_iu + cu
\end{aligned}
$$
로 둔다. $\lambda > 0$이 있어 모든 $x \in \Omega$와 $\xi \in \mathbb{R}^n$에서
$$
\sum_{i,j=1}^na_{ij}(x)\xi_i\xi_j \ge \lambda\lVert \xi \rVert^2
$$
일 때 $L$이 **고르게 타원형**(uniformly elliptic)이라 하고, 아래에서 늘 그렇다고 한다.

$b_0 \ge 0$은 모든 $x \in \Omega$에서 $\lVert (b_1(x), \dots, b_n(x)) \rVert \le b_0$인 수이고, $d > 0$과 실수 $s_0$은 $\Omega \subseteq \{x : s_0 < x_1 < s_0 + d\}$인 수이다.
$$
\begin{gathered}
\beta = \frac{1 + b_0}{\lambda}, \\
C_L = \frac{e^{\beta d} - 1}{\beta}
\end{gathered}
$$
로 둔다. $u, v : \overline{\Omega} \to \mathbb{R}$는 연속이고 $\Omega$에서 두 번 연속미분가능하다. (1)–(3)에서는 $\Omega$에서 $c \le 0$이라 한다.

1. (**최대 원리**) $\Omega$에서 $Lu \ge 0$이면
   $$
   \max_{\overline{\Omega}}u \le \max_{\partial\Omega}u^+
   $$
   이다. $c = 0$이면 $\max_{\overline{\Omega}}u = \max_{\partial\Omega}u$이다.
2. (비교와 유일성) $\Omega$에서 $Lu \ge Lv$이고 $\partial\Omega$에서 $u \le v$이면 $\overline{\Omega}$에서 $u \le v$이다. 따라서 $\Omega$에서 $Lu = Lv$이고 $\partial\Omega$에서 $u = v$이면 $u = v$이다.
3. (**자료의 크기로 누르기**) $F \ge 0$이라 하자. $\Omega$에서 $Lu \ge -F$이면
   $$
   \max_{\overline{\Omega}}u \le \max_{\partial\Omega}u^+ + C_LF
   $$
   이다. $\Omega$에서 $|Lu| \le F$이면 $\max_{\overline{\Omega}}|u| \le \max_{\partial\Omega}|u| + C_LF$이다.
4. ($c > 0$이면 거짓일 수 있다) $\Omega = \{x : 0 < x_i < 1\ (1 \le i \le n)\}$이고 $Lu = \operatorname{lap}u + n\pi^2u$라 하자. $u(x) = \sin(\pi x_1)\cdots\sin(\pi x_n)$은 $Lu = 0$이고 $\partial\Omega$에서 $0$이지만 $\Omega$에서 양수이다.
5. (좁은 영역에서) $c$의 부호를 가정하지 않고, $\Omega$에서 $c \le c_1$이고 $C_Lc_1 < 1$인 $c_1 \ge 0$이 있다고 하자. $\Omega$에서 $Lu \ge 0$이고 $\partial\Omega$에서 $u \le 0$이면 $\overline{\Omega}$에서 $u \le 0$이다.

$\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $a_{ij} = \delta_{ij}$, $b_i = 0$, $c = 0$이면 $L = \operatorname{lap}$이고 (1)은 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (2)에서 나온다. 여기서 $\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$이다.
:::

:::english
Let $n$ be a natural number and $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set. It need not be connected and its boundary need not be smooth. $\overline{\Omega}$ is the closure and $\partial\Omega$ the boundary; twice continuously differentiable functions are those of the entry on second partial derivatives. For a real $t$, $t^+ = \max\{t, 0\}$.

**Operator.** For $i, j \in \{1, \dots, n\}$ let $a_{ij}, b_i, c : \Omega \to \mathbb{R}$ be bounded functions with $a_{ij} = a_{ji}$. They are not assumed continuous. For a twice continuously differentiable $u : \Omega \to \mathbb{R}$ put $Lu = \sum_{i,j=1}^na_{ij}\partial_i\partial_ju + \sum_{i=1}^nb_i\partial_iu + cu$. If there is $\lambda > 0$ with $\sum_{i,j=1}^na_{ij}(x)\xi_i\xi_j \ge \lambda\lVert \xi \rVert^2$ for all $x \in \Omega$ and $\xi \in \mathbb{R}^n$, $L$ is called **uniformly elliptic**; this is assumed throughout.

Let $b_0 \ge 0$ satisfy $\lVert (b_1(x), \dots, b_n(x)) \rVert \le b_0$ for all $x \in \Omega$, and let $d > 0$ and a real $s_0$ satisfy $\Omega \subseteq \{x : s_0 < x_1 < s_0 + d\}$. Put $\beta = \frac{1 + b_0}{\lambda}$ and $C_L = \frac{e^{\beta d} - 1}{\beta}$. The functions $u, v : \overline{\Omega} \to \mathbb{R}$ are continuous, and twice continuously differentiable in $\Omega$. In (1)–(3) assume $c \le 0$ in $\Omega$.

1. (**Maximum principle**) If $Lu \ge 0$ in $\Omega$, then $\max_{\overline{\Omega}}u \le \max_{\partial\Omega}u^+$. If $c = 0$, then $\max_{\overline{\Omega}}u = \max_{\partial\Omega}u$.
2. (Comparison and uniqueness) If $Lu \ge Lv$ in $\Omega$ and $u \le v$ on $\partial\Omega$, then $u \le v$ on $\overline{\Omega}$. Hence, if $Lu = Lv$ in $\Omega$ and $u = v$ on $\partial\Omega$, then $u = v$.
3. (**Bound by the size of the data**) Let $F \ge 0$. If $Lu \ge -F$ in $\Omega$, then $\max_{\overline{\Omega}}u \le \max_{\partial\Omega}u^+ + C_LF$. If $|Lu| \le F$ in $\Omega$, then $\max_{\overline{\Omega}}|u| \le \max_{\partial\Omega}|u| + C_LF$.
4. (It may fail if $c > 0$) Let $\Omega = \{x : 0 < x_i < 1\ (1 \le i \le n)\}$ and $Lu = \operatorname{lap}u + n\pi^2u$. The function $u(x) = \sin(\pi x_1)\cdots\sin(\pi x_n)$ satisfies $Lu = 0$ and vanishes on $\partial\Omega$, but is positive in $\Omega$.
5. (In narrow domains) Without assuming a sign of $c$, suppose that there is $c_1 \ge 0$ with $c \le c_1$ in $\Omega$ and $C_Lc_1 < 1$. If $Lu \ge 0$ in $\Omega$ and $u \le 0$ on $\partial\Omega$, then $u \le 0$ on $\overline{\Omega}$.

Here $\operatorname{lap}$ is that of the entry on vector fields and forms. For $a_{ij} = \delta_{ij}$, $b_i = 0$ and $c = 0$ we have $L = \operatorname{lap}$, and (1) follows from statement (2) of the maximum principle on a compact set. Here $\delta_{ij}$ is $1$ if $i = j$ and $0$ otherwise.
:::

## 직관

방 안의 열이 퍼지기만 하지 않고 바람에 실려 가기도 하고, 재료의 방향마다 전도율이 다를 수도 있습니다. 그런 정상 상태의 방정식이 $Lu = f$입니다. $a_{ij}$는 퍼지는 정도, $b_i$는 바람, $c$는 온도에 비례해 열이 사라지거나($c < 0$) 생기는($c > 0$) 정도입니다.

가장 뜨거운 점이 방 안에 있다고 해 봅시다. 그 점에서 기울기는 $0$이므로 바람은 아무 일도 하지 않습니다. 위로 굽는 방향이 없으므로 퍼짐은 그 점을 데우지 못합니다. 그 점에서 열이 조금이라도 사라진다면 그 온도가 유지될 수 없습니다. 사라지는 열이 없을 때도 아주 조금 사라지는 경우의 극한으로 보면, 안쪽의 온도는 경계의 가장 높은 온도를 넘지 못합니다. 이 논법에는 평균값 성질이 나오지 않습니다. 그래서 계수가 점마다 달라도, 심지어 연속이 아니어도 통합니다.

온도에 비례해 열이 생기면 이야기가 달라집니다. 뜨거운 곳일수록 더 데워지므로 경계가 차가워도 안이 뜨거운 채로 있을 수 있습니다. 다만 방이 좁으면 생긴 열이 금세 경계로 빠져나가므로 그런 일이 없습니다. (5)가 그 말입니다.

## 증명

:::idea
부등호가 순부등호이면 안쪽 최댓점에서 바로 모순입니다. 등호를 허락할 때는 $L$의 값이 양수인 함수를 조금 더해 순부등호로 만듭니다. (3)에서는 $L$의 값이 $-F$ 이하인 비교함수를 만들어 뺍니다.
:::

:::hint
$e^{\beta x_1}$에 $c$의 항을 뺀 연산자를 적용하면 무엇이 나옵니까? $\beta\lambda - b_0$은 얼마입니까?
:::

:::hint
$c \le 0$일 때는 $\{x \in \Omega : u(x) > 0\}$에서만 생각해 보십시오. 거기서 $cu$의 부호는 무엇입니까?
:::

:::proof
$L_0u = Lu - cu$로 쓴다. 곧 $L_0$은 $c$의 항을 뺀 연산자이다.

**비교함수.** $\psi(x) = e^{\beta(x_1 - s_0)}$으로 두면
$$
\begin{aligned}
L_0\psi &= (a_{11}\beta^2 + b_1\beta)\psi \\
&\ge \beta(\lambda\beta - b_0)\psi = \beta\psi
\end{aligned}
$$
이다. $\xi = e_1$로 둔 타원성에서 $a_{11} \ge \lambda$이고, $|b_1| \le b_0$이며, $\lambda\beta - b_0 = 1$이기 때문이다. $\Omega$에서 $x_1 > s_0$이므로 $\psi \ge 1$이고 $L_0\psi \ge \beta > 0$이다.

**(1). $c = 0$인 경우.** 먼저 $w : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\Omega$에서 두 번 연속미분가능하며 $L_0w > 0$이면 $w$의 최댓값이 $\Omega$의 점에서 나올 수 없음을 보인다. $x_0 \in \Omega$에서 최댓값이라 하자. [[second-derivative-test-in-rn|ℝⁿ 의 이계도함수 판정법]]의 (3)에 의해 $\partial_iw(x_0) = 0$이고 $B = \operatorname{Hess}w(x_0)$은 음의 준정부호이다. $A = (a_{ij}(x_0))$은 대칭행렬이므로 [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 직교행렬 $Q$와 대각행렬 $D = \operatorname{diag}(d_1, \dots, d_n)$이 있어 $A = QDQ^T$이고, 타원성에 의해 $d_i \ge \lambda > 0$이다. [[trace-of-product|곱의 대각합]]의 (1)에 의해
$$
\begin{aligned}
L_0w(x_0) &= \operatorname{tr}(AB) = \operatorname{tr}(DQ^TBQ) \\
&= \sum_{i=1}^nd_i\,\langle Qe_i, BQe_i \rangle \le 0
\end{aligned}
$$
이므로 모순이다.

$c = 0$이고 $Lu = L_0u \ge 0$이라 하자. $\varepsilon > 0$이면 $L_0(u + \varepsilon\psi) > 0$이므로 $u + \varepsilon\psi$의 최댓값은 $\partial\Omega$에서 나온다. $\overline{\Omega}$에서 $0 \le \psi \le e^{\beta d}$이므로
$$
\max_{\overline{\Omega}}u \le \max_{\partial\Omega}u + \varepsilon e^{\beta d}
$$
이고 $\varepsilon \to 0$으로 보낸다. $\overline{\Omega}$는 공집합이 아닌 콤팩트 집합이고 $\partial\Omega = \overline{\Omega} - \Omega$는 공집합이 아니므로(콤팩트 집합의 최대 원리의 (1)과 같은 까닭이다) 최댓값들이 있다.

**(1). $c \le 0$인 경우.** $\Omega' = \{x \in \Omega : u(x) > 0\}$은 열린집합이다. 공집합이면 $\overline{\Omega}$에서 $u \le 0$이므로 끝난다. 공집합이 아니면 $\Omega'$에서 $L_0u = Lu - cu \ge 0$이므로 앞의 경우를 $\Omega'$과 $L_0$에 쓸 수 있고 $\max_{\overline{\Omega'}}u = \max_{\partial\Omega'}u$이다. $\partial\Omega'$의 점은 $\Omega$에 들지 않으면 $\partial\Omega$의 점이다. $\Omega$에 들면 $\Omega'$의 점이 아니므로 $u \le 0$이다. 어느 쪽이든 $u \le \max_{\partial\Omega}u^+$이고, $\Omega'$ 밖에서는 $u \le 0$이거나 $\partial\Omega$의 점이다.

**(2).** $L(u - v) \ge 0$이고 $\partial\Omega$에서 $(u - v)^+ = 0$이므로 (1)에 의해 $u - v \le 0$이다. 뒤의 말은 $u$와 $v$를 바꾸어 한 번 더 쓴다.

**(3).** $w = \frac{F}{\beta}(e^{\beta d} - \psi)$로 둔다. $\overline{\Omega}$에서 $1 \le \psi \le e^{\beta d}$이므로 $0 \le w \le C_LF$이다. $c \le 0$이고 $w \ge 0$이므로
$$
\begin{aligned}
Lw &= -\frac{F}{\beta}L_0\psi + cw \\
&\le -\frac{F}{\beta}L_0\psi \le -F
\end{aligned}
$$
이다. 따라서 $L(u - w) \ge 0$이고, (1)에 의해 $u - w \le \max_{\partial\Omega}(u - w)^+ \le \max_{\partial\Omega}u^+$이다. $|Lu| \le F$이면 $u$와 $-u$에 쓴다.

**(4).** $\partial_i\partial_iu = -\pi^2u$이므로 $\operatorname{lap}u = -n\pi^2u$이다. $\partial\Omega$의 점에서는 어떤 좌표가 $0$이나 $1$이고, $\Omega$에서는 모든 인수가 양수이다.

**(5).** $L_1u = Lu - c^+u$로 두면 $L_1$의 영차 항의 계수는 $c - c^+ \le 0$이고 나머지 계수는 $L$과 같으므로 $C_L$도 같다. $m = \max_{\overline{\Omega}}u^+$라 하자. $L_1u = Lu - c^+u \ge -c_1m$이므로 (3)에 의해 $\max_{\overline{\Omega}}u \le C_Lc_1m$이다. $m > 0$이면 $m = \max_{\overline{\Omega}}u \le C_Lc_1m < m$이 되어 모순이다. 따라서 $m = 0$이다.
:::

## 예시와 반례

:::example[바람이 부는 방의 온도 어림하기]
너비가 $1$인 방에서 $\operatorname{lap}u + b_1\partial_1u + \dots + b_n\partial_nu = f$이고, 바람의 세기는 $2$ 이하, $|f| \le 1$, 벽의 온도는 $0$이라 합시다. $\lambda = 1$, $b_0 = 2$, $d = 1$이므로 $\beta = 3$이고
$$
|u| \le C_L = \frac{e^3 - 1}{3} \approx 6.36
$$
입니다. 바람이 어느 방향으로 어떻게 바뀌어 부는지, 방의 모양이 어떤지 몰라도 됩니다. 바람이 없고 방이 반지름 $\rho$인 닫힌 공에 들면 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (5)의 상수 $\frac{\rho^2}{2n}$도 쓸 수 있으므로, 둘 가운데 작은 쪽을 고릅니다.
:::

:::example[열이 사라지는 방정식의 유일성]
$\operatorname{lap}u - u = f$에서는 $c = -1$입니다. (2)에 의해 경계값이 같은 해는 유계 열린집합이 어떤 모양이든 하나뿐입니다. 반대로 $\operatorname{lap}u + 2\pi^2u = 0$은 (4)에 의해 단위 정사각형에서 경계값이 $0$인 해를 여럿 가집니다.
:::

:::counterexample[영차 항이 음수일 때 양의 부분을 뺄 수 없다]
구간 $(-1, 1)$에서 $u(x) = -\cosh x$는 $u'' - u = 0$을 만족합니다. 최댓값은 안쪽의 $u(0) = -1$이고 경계의 값 $-\cosh 1 \approx -1.54$보다 큽니다. (1)의 오른쪽에서 $u^+$를 $u$로 바꿀 수 없습니다.
:::

:::counterexample[계수가 유계가 아닐 때]
$n = 1$, $\Omega = (-1, 1)$에서 $u(x) = 1 - x^4$라 하고 $x \ne 0$이면 $b(x) = -3/x$, $b(0) = 0$으로 두면 모든 점에서 $u'' + bu' = 0$입니다. 경계에서 $u = 0$인데 $u(0) = 1$입니다. $b$가 $0$의 둘레에서 유계가 아니므로 (1)과 어긋나지 않습니다.
:::

:::counterexample[타원형이 아닐 때]
$\{x : 0 < x_1 < \pi,\ 0 < x_2 < \pi\}$에서 $u(x) = \sin x_1\sin x_2$는 $\partial_1\partial_1u - \partial_2\partial_2u = 0$이고 경계에서 $0$이지만 안에서 양수입니다. 최댓점의 헤세 행렬이 음의 준정부호라는 것만으로는 두 항의 차의 부호를 알 수 없습니다.
:::

:::remark[양수인 계수의 한계]
$L = \operatorname{lap} + c_1$이고 $c_1$이 상수일 때 (5)의 조건은 충분조건일 뿐입니다. $\Omega = (0, d)$이면 (5)의 조건은 $c_1 < 1/(e^d - 1)$이지만, $c_1 = \pi^2/d^2$이 되어야 $\sin(\pi x/d)$가 반례로 나타납니다. $c_1$이 유계 열린집합의 [[first-dirichlet-eigenfunction|첫째 디리클레 고윳값]]이면, 그 고유함수가 경계까지 연속이고 경계에서 $0$인 영역에서는 (4)와 같은 일이 생깁니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $a_{ij}$의 연속은 어디에 쓰였습니까?]
쓰이지 않았습니다. 최댓점 하나에서의 값 $a_{ij}(x_0)$만 쓰고, 비교함수에서는 타원성과 $b_1$의 크기만 씁니다.
:::

:::check[$d$를 첫째 좌표의 방향이 아니라 다른 방향의 너비로 잡아도 됩니까?]
됩니다. 단위벡터 $e$에 대하여 $\psi(x) = e^{\beta(\langle x, e \rangle - s_0)}$으로 두면 같은 계산이 성립합니다. 길고 가는 영역에서는 가는 쪽의 너비를 쓰는 것이 좋습니다.
:::
