---
title: 에너지를 지키는 이산화
title_en: Skew-Symmetric Discretisation and Discrete Energy Estimates
aliases: [반대칭 대류항, 엇대칭 대류항, 이산 에너지 등식, 선형화한 음함수 오일러 방법, 나비에–스토크스의 크랭크–니컬슨 방법, skew-symmetric convection, discrete energy identity, linearly implicit Euler method, Crank-Nicolson scheme for Navier-Stokes]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M60", "76D05"]
level: grad
summary: "어림한 속도는 발산이 정확히 0 이 아니어서 대류항이 에너지를 만들어 낼 수 있다. 대류항을 반대칭으로 고치면 시각의 간격에 조건 없이 에너지가 눌리고, 크랭크–니컬슨 꼴에서는 에너지 등식이 정확히 성립함을 증명한다. 고치지 않으면 일차원 어림 공간에서도 답이 유한한 시각에 무한히 커지는 예를 든다."
requires: [open-set-in-metric-space, integral-on-an-open-set, weak-derivatives-of-classical-functions, explicit-scheme-for-the-heat-equation, vanishing-boundary-values-criterion, sobolev-space-h1-zero, lax-milgram-theorem, uniqueness-on-an-interval]
proof: full
sources:
  - ref: maeda-soga-chorin-projection
    loc: "2.3절, 식 (2.7) (p.10), 정리 2.9와 그 증명 (pp.10–12), 정리 2.10 (p.12)"
    checked: original
    note: "출처는 밀어 주는 속도를 앞 걸음의 것으로 고정하고 대류항을 양옆의 평균으로 둔 차분 방정식에서, 구하는 속도 자신과 내적하여 답이 하나뿐임을 증명한다. 정리 2.10 은 같은 내적에서 나오는 에너지의 어림을 적는다. 이 항목은 같은 계산을 유한차원 어림 공간에서 쓴다. 진술과 증명, 예의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고 $\nu > 0$, $k > 0$이다. 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]], 직선 조건은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 것이다.

**어림 공간.** $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며, 모든 $j$에서 $j$번째 직선 조건을 만족하는 뺄 수 있는 집합 밖에서 연속미분가능하고 일계 편도함수가 유계인 함수를 **조각마다 매끄러운 함수**라 하자. 이 이름은 이 항목에서만 쓴다. $X_h$는 $n$개의 성분이 모두 조각마다 매끄러운 벡터장으로 된 유한차원 벡터공간이고, $M_h$는 $\mathbf{L}^2(\Omega)$의 유한차원 부분공간이다.
$$
\begin{aligned}
&V_h = \{v \in X_h : \\
&\quad \text{모든 } q \in M_h\text{에서 } \langle q, \operatorname{div}v \rangle = 0\}
\end{aligned}
$$
으로 둔다. $V_h$의 원소의 발산은 $0$이 아닐 수 있다. $\lVert v \rVert$와 $\lVert Dv \rVert$는 $|v|$와 $|Dv|$의 제곱의 적분의 제곱근이다.

**두 대류항.** 성분이 조각마다 매끄러운 $a$, $v$, $w$에 대하여
$$
\begin{aligned}
b(a, v, w) &= \int_\Omega\langle (a \cdot \nabla)v, w \rangle, \\
\widetilde{b}(a, v, w) &= \tfrac12\bigl(b(a, v, w) - b(a, w, v)\bigr)
\end{aligned}
$$
로 둔다. 도함수가 없는 점은 뺄 수 있는 집합을 이루므로 적분에 상관없다.

다음이 성립한다.

1. (**반대칭인 대류항**) 모든 $a$, $v$, $w$에서
   $$
   \begin{aligned}
   \widetilde{b}(a, v, v) &= 0, \\
   \widetilde{b}(a, v, w) &= b(a, v, w) \\
   &\quad + \frac12\int_\Omega(\operatorname{div}a)\langle v, w \rangle, \\
   b(a, v, v) &= -\frac12\int_\Omega(\operatorname{div}a)|v|^2
   \end{aligned}
   $$
   이다. $\operatorname{div}a = 0$이면 $\widetilde{b}(a, v, w) = b(a, v, w)$이다.
2. (**선형화한 음함수 오일러 방법**) $u^m \in X_h$와 $f \in \mathbf{L}^2(\Omega)^n$이 주어지면 모든 $v \in V_h$에서
   $$
   \begin{aligned}
   &\frac1k\langle u^{m+1} - u^m, v \rangle \\
   &\quad + \widetilde{b}(u^m, u^{m+1}, v) \\
   &\quad + \nu\langle Du^{m+1}, Dv \rangle = \langle f, v \rangle
   \end{aligned}
   $$
   인 $u^{m+1} \in V_h$가 정확히 하나 있고
   $$
   \begin{aligned}
   &\lVert u^{m+1} \rVert^2 + \lVert u^{m+1} - u^m \rVert^2 \\
   &\qquad + 2\nu k\lVert Du^{m+1} \rVert^2 \\
   &\quad = \lVert u^m \rVert^2 + 2k\langle f, u^{m+1} \rangle
   \end{aligned}
   $$
   이다. 따라서 $f = 0$이면 $k$가 무엇이든 $M \ge 1$에서
   $$
   \begin{aligned}
   &\lVert u^M \rVert^2 + 2\nu k\sum_{m=1}^{M}\lVert Du^m \rVert^2 \\
   &\quad \le \lVert u^0 \rVert^2
   \end{aligned}
   $$
   이다.
3. (**크랭크–니컬슨 꼴**) $u^m \in V_h$, $a \in X_h$, $f \in \mathbf{L}^2(\Omega)^n$이 주어지면 $\overline{u} = \tfrac12(u^{m+1} + u^m)$으로 쓸 때 모든 $v \in V_h$에서
   $$
   \begin{aligned}
   &\frac1k\langle u^{m+1} - u^m, v \rangle + \widetilde{b}(a, \overline{u}, v) \\
   &\quad + \nu\langle D\overline{u}, Dv \rangle = \langle f, v \rangle
   \end{aligned}
   $$
   인 $u^{m+1} \in V_h$가 정확히 하나 있고
   $$
   \begin{aligned}
   &\lVert u^{m+1} \rVert^2 + 2\nu k\lVert D\overline{u} \rVert^2 \\
   &\quad = \lVert u^m \rVert^2 + 2k\langle f, \overline{u} \rangle
   \end{aligned}
   $$
   이다.
4. (**고치지 않으면 터질 수 있다**) $\Omega = (0, 1)^2$이고
   $$
   \begin{aligned}
   w_1 &= -\sin(2\pi x_1)\sin(\pi x_2), \\
   w_2 &= \sin(\pi x_1)\sin(\pi x_2)
   \end{aligned}
   $$
   라 하자. $X_h$는 $w = (w_1, w_2)$의 실수배 전체, $M_h$는 $x_1 < \tfrac12$에서 수 $s$, $x_1 > \tfrac12$에서 $-s$인 압력 전체이다. 그러면 $V_h = X_h$이다. $u(t) = c(t)w$이고 $c(0) = c_0 > 0$이라 하자. $c_* = \tfrac{21\pi^2\nu}{4}$, $r = \tfrac{7\pi^2\nu}{2}$로 쓴다.
   - (i) 모든 $v \in V_h$에서 $\langle \partial_tu, v \rangle + b(u, u, v) + \nu\langle Du, Dv \rangle = 0$인 것은 정확히 $c' = \tfrac23c^2 - rc$일 때이다. $c_0 > c_*$이면 해는
     $$
     \begin{aligned}
     &c(t) = \frac{c_*}{q(t)}, \\
     &q(t) = 1 - \frac{c_0 - c_*}{c_0}\exp(rt), \\
     &t^* = \frac1r\ln\frac{c_0}{c_0 - c_*}
     \end{aligned}
     $$
     로 $0 \le t < t^*$에서만 있고, $t \to t^*$일 때 $c(t) \to \infty$이다.
   - (ii) $b$를 $\widetilde{b}$로 바꾸면 해는 모든 $t \ge 0$에서 $c(t) = c_0\exp(-rt)$이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$, $\nu > 0$ and $k > 0$.

**Approximation spaces.** In this entry a function is called piecewise smooth if it is continuous on $\overline{\Omega}$, $0$ on $\partial\Omega$, and continuously differentiable with bounded first partial derivatives outside a removable set satisfying the $j$-th line condition for every $j$. Let $X_h$ be a finite-dimensional vector space of vector fields with $n$ piecewise smooth components, $M_h$ a finite-dimensional subspace of $\mathbf{L}^2(\Omega)$, and $V_h = \{v \in X_h : \langle q, \operatorname{div}v \rangle = 0 \text{ for all } q \in M_h\}$. Elements of $V_h$ need not have divergence $0$.

**Two convection terms.** For $a$, $v$, $w$ with piecewise smooth components put $b(a, v, w) = \int_\Omega\langle (a \cdot \nabla)v, w \rangle$ and $\widetilde{b}(a, v, w) = \tfrac12(b(a, v, w) - b(a, w, v))$.

1. (Skew-symmetric convection) $\widetilde{b}(a, v, v) = 0$, $\widetilde{b}(a, v, w) = b(a, v, w) + \tfrac12\int_\Omega(\operatorname{div}a)\langle v, w \rangle$ and $b(a, v, v) = -\tfrac12\int_\Omega(\operatorname{div}a)|v|^2$. If $\operatorname{div}a = 0$, then $\widetilde{b}(a, v, w) = b(a, v, w)$.
2. (Linearly implicit Euler method) Given $u^m \in X_h$ and $f \in \mathbf{L}^2(\Omega)^n$, there is exactly one $u^{m+1} \in V_h$ with $\frac1k\langle u^{m+1} - u^m, v \rangle + \widetilde{b}(u^m, u^{m+1}, v) + \nu\langle Du^{m+1}, Dv \rangle = \langle f, v \rangle$ for all $v \in V_h$, and $\lVert u^{m+1} \rVert^2 + \lVert u^{m+1} - u^m \rVert^2 + 2\nu k\lVert Du^{m+1} \rVert^2 = \lVert u^m \rVert^2 + 2k\langle f, u^{m+1} \rangle$. Hence, for $f = 0$ and any $k$, $\lVert u^M \rVert^2 + 2\nu k\sum_{m=1}^{M}\lVert Du^m \rVert^2 \le \lVert u^0 \rVert^2$ for $M \ge 1$.
3. (Crank–Nicolson form) Given $u^m \in V_h$, $a \in X_h$ and $f \in \mathbf{L}^2(\Omega)^n$, write $\overline{u} = \tfrac12(u^{m+1} + u^m)$. There is exactly one $u^{m+1} \in V_h$ with $\frac1k\langle u^{m+1} - u^m, v \rangle + \widetilde{b}(a, \overline{u}, v) + \nu\langle D\overline{u}, Dv \rangle = \langle f, v \rangle$ for all $v \in V_h$, and $\lVert u^{m+1} \rVert^2 + 2\nu k\lVert D\overline{u} \rVert^2 = \lVert u^m \rVert^2 + 2k\langle f, \overline{u} \rangle$.
4. (Without the correction the solution can blow up) Let $\Omega = (0, 1)^2$, $w_1 = -\sin(2\pi x_1)\sin(\pi x_2)$, $w_2 = \sin(\pi x_1)\sin(\pi x_2)$, let $X_h$ consist of the real multiples of $w = (w_1, w_2)$ and $M_h$ of the pressures equal to a number $s$ for $x_1 < \tfrac12$ and $-s$ for $x_1 > \tfrac12$. Then $V_h = X_h$. Let $u(t) = c(t)w$ with $c(0) = c_0 > 0$, $c_* = \tfrac{21\pi^2\nu}{4}$ and $r = \tfrac{7\pi^2\nu}{2}$. (i) The equation $\langle \partial_tu, v \rangle + b(u, u, v) + \nu\langle Du, Dv \rangle = 0$ for all $v \in V_h$ holds if and only if $c' = \tfrac23c^2 - rc$. If $c_0 > c_*$, the solution is $c(t) = c_*/q(t)$ with $q(t) = 1 - \tfrac{c_0 - c_*}{c_0}\exp(rt)$, exists only for $0 \le t < t^* = \frac1r\ln\frac{c_0}{c_0 - c_*}$, and tends to $\infty$ as $t \to t^*$. (ii) With $\widetilde{b}$ in place of $b$ the solution is $c(t) = c_0\exp(-rt)$ for all $t \ge 0$.
:::

## 직관

비압축 흐름에서 대류항은 운동에너지를 여기저기 옮기기만 하고 만들거나 없애지 않습니다. 그 까닭은 발산이 $0$이기 때문입니다. 한 곳에서 흘러나간 것이 모두 다른 곳으로 들어갑니다. 그런데 유한요소로 어림한 속도는 발산을 $M_h$의 압력으로 시험했을 때만 $0$입니다. 압력이 모르는 만큼의 발산이 남아 있고, 유체가 벌어지는 곳에 속도가 몰려 있으면 대류항이 에너지를 만들어 냅니다. (1)의 셋째 식이 그 양을 정확히 말해 줍니다.

고치는 방법은 간단합니다. 참해에서는 $0$인 항 $\tfrac12(\operatorname{div}a)v$를 더합니다. 그러면 두 자리를 바꿀 때 부호가 바뀌는 꼴이 되어, 발산이 얼마이든 자기 자신으로 시험하면 $0$입니다. 방정식을 바꾼 것이 아니라 어림할 때 잃어버린 성질을 돌려놓은 것입니다.

(2)와 (3)은 그 덕분에 시각의 간격에 아무 조건이 없습니다. (2)는 밀어 주는 속도를 앞 걸음의 것으로 고정했으므로 걸음마다 선형 연립방정식 하나만 풀면 됩니다. 등식에 있는 $\lVert u^{m+1} - u^m \rVert^2$은 방법이 스스로 만든 마찰입니다. (3)에는 이 항이 없어서 점성이 없애는 만큼만 에너지가 줄어듭니다.

모든 항을 앞 걸음의 값으로 셈하는 양함수 방법은 다릅니다. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]에서처럼 점성항 때문에 $k$를 $h^2/\nu$의 상수배 아래로 잡아야 하고, 대류항을 반대칭으로 고쳐도 이 제한은 없어지지 않습니다.

## 증명

:::idea
(1)은 $(a\langle v, w \rangle)$의 발산을 적분하면 $0$이라는 것이다. (2)와 (3)은 새 속도와 평균 속도를 시험함수로 넣는다. (4)는 적분 세 개를 계산하면 수 하나의 미분방정식이 된다.
:::

:::hint
$\langle (a \cdot \nabla)v, w \rangle + \langle (a \cdot \nabla)w, v \rangle = \sum_ja_j\,\partial_j\langle v, w \rangle$이다.
:::

:::hint
(4)에서 $b(w, w, w)$는 (1)의 셋째 식으로 계산하는 것이 빠르다.
:::

:::proof
**(1).** 첫 식은 정의에서 나온다. 조각마다 매끄러운 두 함수의 곱은 조각마다 매끄럽다. 예외가 되는 두 집합의 합집합도 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (iv)에 의해 같은 조건을 만족하기 때문이다. 따라서 $g_j = a_j\langle v, w \rangle$는 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소를 주고 그 약한 도함수는 보통의 도함수이다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)를 상수함수 $1$과 함께 쓰면 $\int_\Omega\partial_jg_j = 0$이다. $j$에 대해 더하면
$$
\begin{aligned}
0 &= \int_\Omega(\operatorname{div}a)\langle v, w \rangle \\
&\quad + b(a, v, w) + b(a, w, v)
\end{aligned}
$$
이다. 여기서 $b(a, w, v)$를 풀어 $\widetilde{b}$의 정의에 넣으면 둘째 식이고, $w = v$로 두면 셋째 식이다.

**(2).** $V_h$에 내적 $\langle v, w \rangle$을 준다. 연속함수로 된 공간이므로 이것은 내적이고 유한차원이므로 힐베르트 공간이며 그 위의 형식은 모두 유계이다.
$$
\begin{aligned}
(v, z) \to\ &\frac1k\langle v, z \rangle + \widetilde{b}(u^m, z, v) \\
&+ \nu\langle Dv, Dz \rangle
\end{aligned}
$$
는 $v = z$일 때 $\tfrac1k\lVert v \rVert^2$ 이상이므로 강압적이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $u^{m+1}$이 정확히 하나 있다. $v = u^{m+1}$을 넣고 $2k$를 곱한 뒤
$$
\begin{aligned}
&2\langle u^{m+1} - u^m, u^{m+1} \rangle = \lVert u^{m+1} \rVert^2 \\
&\quad + \lVert u^{m+1} - u^m \rVert^2 - \lVert u^m \rVert^2
\end{aligned}
$$
을 쓰면 등식이다. $f = 0$일 때 $m = 0, \dots, M - 1$에 걸쳐 더하면 마지막 부등식이다.

**(3).** $u^{m+1} - u^m = 2(\overline{u} - u^m)$이므로 식은 $\overline{u} \in V_h$에 대한
$$
\begin{aligned}
&\frac2k\langle \overline{u}, v \rangle + \widetilde{b}(a, \overline{u}, v) + \nu\langle D\overline{u}, Dv \rangle \\
&\quad = \langle f, v \rangle + \frac2k\langle u^m, v \rangle
\end{aligned}
$$
와 같다. (2)와 같은 까닭으로 해가 하나 있고 $u^{m+1} = 2\overline{u} - u^m$이다. $v = \overline{u}$를 넣고 $2k$를 곱하면 $2\langle u^{m+1} - u^m, \overline{u} \rangle = \lVert u^{m+1} \rVert^2 - \lVert u^m \rVert^2$이므로 등식이 나온다.

**(4).** $\operatorname{div}w = -2\pi\cos(2\pi x_1)\sin(\pi x_2) + \pi\sin(\pi x_1)\cos(\pi x_2)$이다. $0 < x_1 < \tfrac12$에서 첫 항은 $x_1$로 적분하면 $0$이고 둘째 항은 $x_2$로 적분하면 $0$이다. $x_1 > \tfrac12$에서도 같다. 따라서 $w \in V_h$이다.

사인의 제곱의 적분에서 $\lVert w \rVert^2 = \tfrac14 + \tfrac14 = \tfrac12$이고
$$
\begin{aligned}
\lVert Dw \rVert^2 &= \frac{4\pi^2 + \pi^2}{4} + \frac{\pi^2 + \pi^2}{4} \\
&= \frac{7\pi^2}{4}
\end{aligned}
$$
이다. (1)의 셋째 식으로 $b(w, w, w)$를 구한다. $|w|^2 = ((\sin(2\pi x_1))^2 + (\sin(\pi x_1))^2)(\sin(\pi x_2))^2$이다. $\operatorname{div}w$의 둘째 항은 $x_2$에 대해 $\cos(\pi x_2)(\sin(\pi x_2))^2$가 되어 적분이 $0$이다. 첫째 항에서는
$$
\begin{aligned}
&\int_0^1\cos(2\pi s)(\sin(2\pi s))^2\,ds = 0, \\
&\int_0^1\cos(2\pi s)(\sin(\pi s))^2\,ds = -\frac14, \\
&\int_0^1(\sin(\pi s))^3\,ds = \frac{4}{3\pi}
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\int_\Omega(\operatorname{div}w)|w|^2 \\
&\quad = -2\pi \cdot \Bigl(-\frac14\Bigr) \cdot \frac{4}{3\pi} = \frac23
\end{aligned}
$$
이고 $b(w, w, w) = -\tfrac13$이다.

(i) $v = w$로 시험하면 $\tfrac12c' - \tfrac13c^2 + \tfrac{7\pi^2\nu}{4}c = 0$이고, 이것이 적은 식이다. $c_* = \tfrac{3r}{2}$이므로 $c' = \tfrac23c(c - c_*)$이다. 적은 함수는 $c(0) = c_0$이고 $q' = r(q - 1)$이므로 $c' = -\tfrac{c_*q'}{q^2} = \tfrac{rc_*(1 - q)}{q^2} = \tfrac{r}{c_*}c^2 - rc$이며 $\tfrac{r}{c_*} = \tfrac23$이다. 오른쪽은 $c$의 다항식이라 해는 하나뿐이다([[uniqueness-on-an-interval|구간 전체에서의 유일성]]). $c_0 > c_*$이면 $q$는 $1$보다 작은 양수에서 시작해 줄어들어 $t^*$에서 $0$이 된다.

(ii) $\widetilde{b}(w, w, w) = 0$이므로 $c' = -rc$이다.
:::

## 예시와 반례

:::example[같은 시작, 다른 끝]
(4)에서 $\nu = 0.01$, $c_0 = 1$로 둡니다. $c_* = 0.518$이고 $r = 0.345$이며 터지는 시각은 $t^* = 2.11$입니다(반올림).

| $t$ | 고치지 않은 $c(t)$ | 고친 $c(t)$ |
|---|---|---|
| $0$ | $1$ | $1$ |
| $0.5$ | $1.21$ | $0.841$ |
| $1$ | $1.62$ | $0.708$ |
| $1.5$ | $2.71$ | $0.596$ |
| $2$ | $13.5$ | $0.501$ |

힘이 없는 비압축 흐름의 운동에너지는 줄어들기만 하므로 가운데 열은 유체와 아무 상관이 없는 답입니다. 왼쪽 반과 오른쪽 반에서 나가는 양을 맞춘 것만으로는 모자랐습니다.
:::

:::example[한 걸음 계산하기]
같은 공간에서 (2)를 $u^m = cw$, $f = 0$으로 쓰면 $u^{m+1} = c'w$이고 $\tfrac{1}{2k}(c' - c) + \tfrac{7\pi^2\nu}{4}c' = 0$이므로 $c' = \tfrac{c}{1 + rk}$입니다. $k$가 아무리 커도 $0 < c' < c$입니다. 고치지 않은 $b$를 쓰면 $c' = c/(1 + rk - \tfrac23kc)$이고, $k(\tfrac23c - r) = 1$이면 분모가 $0$이라 답이 없습니다. $\nu = 0.01$, $c = 1$이면 $k = 3.11\ldots$일 때입니다.
:::

:::counterexample[발산이 0 이 아닌 곳이 늘 해로운 것은 아니다]
(4)에서 $c_0 < 0$으로 시작하면 $c' = \tfrac23c^2 - rc > 0$이므로 $c$는 $0$으로 올라가고 에너지는 고친 것보다도 빨리 줄어듭니다. $0 < c_0 < c_*$일 때도 점성이 이겨서 답은 $0$으로 갑니다. 고치지 않은 방법이 어떤 계산에서 멀쩡해 보인다고 해서 안전하다는 뜻은 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $a$를 $u^m$으로 두는 것과 $\tfrac32u^m - \tfrac12u^{m-1}$로 두는 것 가운데 어느 쪽이 에너지 등식을 지키는가?]
둘 다 지킵니다. 등식은 $a$가 $X_h$의 무엇이든 성립합니다. 둘의 차이는 정확도에 있습니다. 가운데 시각의 속도를 $u^m$으로 어림하면 $k$에 비례하는 오차가 생기고, 뒤의 것은 매끄러운 해에서 $k^2$에 비례하는 오차를 줍니다.
:::

:::check[(2)에서 $u^0$이 $V_h$의 원소가 아니어도 되는가?]
됩니다. $u^m$은 $X_h$의 원소이기만 하면 되고 $u^1$부터는 $V_h$에 듭니다. 에너지 부등식에도 $\lVert u^0 \rVert$가 그대로 나옵니다.
:::
