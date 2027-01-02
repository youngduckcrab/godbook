---
title: 약한 해와 좋은 해의 일치
title_en: Weak–Strong Uniqueness for the Navier–Stokes Equations
aliases: [약해와 강해의 일치, 르레–호프 약한 해의 조건부 유일성, 프로디–세린 꼴의 유일성, weak-strong uniqueness, conditional uniqueness of Leray–Hopf solutions]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35A02"]
level: grad
summary: "기울기의 네제곱이 시각에 대해 적분가능한 약한 해가 하나 있으면, 처음 속도와 힘이 같은 모든 르레–호프 약한 해가 그것과 같다는 것을 증명한다. 두 해의 처음 속도가 다를 때의 어림도 상수까지 적는다. 기울기가 연속인 해, 특히 주기 상자의 강한 해가 있는 동안 르레–호프 약한 해는 그것뿐이라는 것을 이끌어 낸다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - leray-hopf-weak-solution
  - existence-of-leray-hopf-solutions
  - weakly-continuous-functions-with-finite-dissipation
  - energy-identity-for-coefficient-systems
  - hilbert-space-valued-functions-of-time
  - taylor-green-vortex
  - uniqueness-of-weak-solutions-in-the-plane
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "4.3절, 보조정리 4.9 와 그 증명 (pp.50–52)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 기울기가 유한한 시각부터, 존재 정리로 만든 약한 해가 반강한 해와 얼마 동안 같다는 것을 증명하고, 좋은 해의 속도의 최댓값의 제곱의 적분으로 차를 누른다. 이 항목은 유계 영역과 주기 상자에서 기울기의 네제곱의 적분으로 누르고 힘을 넣는다. 에너지 부등식, 에너지 등식, 좋은 해를 시험장으로 쓴 등식을 더하는 순서는 출처와 같다."
  - ref: leray-viscous-liquid-translation
    loc: "§32, 식 (6.3) (원문 pp.241–244, PDF pp.99–105)"
    checked: original
    note: "출처는 전체 공간에서 반정칙인 해와 난류 해의 차를 속도의 최댓값의 제곱의 적분으로 누르고(식 (6.3)), 처음 상태가 같으면 두 해가 같다고 결론짓는다. 이 항목의 (2)와 생각이 같고 누르는 양이 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $b$와 상수 $c_n$은 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1)의 것이다. (D)에서는 $c_2 = 2^{-1/2}$, $c_3 = 3^{-3/4}$으로 둔다. 약한 해와 르레–호프 약한 해는 [[leray-hopf-weak-solution|르레–호프 약한 해]]의 것이다. $T > 0$이고 $f \in C([0, T]; \mathbf{L}^2(\Omega)^n)$이다.

**좋은 해.** 힘이 $f$인 $[0, T]$에서의 약한 해 $v$가
$$
\int_0^T\lVert \mathsf{D}v \rVert^4\,ds < \infty
$$
를 만족할 때, 곧 $\lVert \mathsf{D}v(s) \rVert^4$이 적분가능할 때, $v$를 이 항목에서 **좋은 해**라 부른다. 거의 모든 $s$에서
$$
\beta_v(s) = \begin{cases} \dfrac{c_2^2}{2\nu}\lVert \mathsf{D}v(s) \rVert^2 & (n = 2) \\[2ex] \dfrac{27c_3^4}{128\nu^3}\lVert \mathsf{D}v(s) \rVert^4 & (n = 3) \end{cases}
$$
로 둔다. (D)에서 두 계수는 차례로 $\frac{1}{4\nu}$과 $\frac{1}{128\nu^3}$이다. 다음이 성립한다.

1. (**에너지 등식**) 좋은 해 $v$는 $C([0, T]; H)$의 원소이고, $0 \le a \le t \le T$이면
   $$
   \begin{aligned}
   &\tfrac12\lVert v(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}v \rVert^2\,ds \\
   &\quad = \tfrac12\lVert v(a) \rVert^2 + \int_a^t\langle f, v \rangle\,ds
   \end{aligned}
   $$
   이다. 따라서 좋은 해는 르레–호프 약한 해이다.
2. (**차의 어림과 일치**) $v$가 좋은 해이고 $u$가 같은 힘 $f$를 받는 $[0, T]$에서의 르레–호프 약한 해이면, 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert u(t) - v(t) \rVert^2 \\
   &\ \le \lVert u(0) - v(0) \rVert^2 \\
   &\qquad \cdot \exp\Bigl(\int_0^t\beta_v\,ds\Bigr)
   \end{aligned}
   $$
   이다. 특히 $u(0) = v(0)$이면 $u = v$이다. 그러므로 좋은 해가 하나 있으면, 그 처음 속도와 힘을 갖는 $[0, T]$에서의 르레–호프 약한 해는 그것뿐이다.
3. (**기울기가 연속인 해**) $0 < T_1 \le \infty$이고 $f : [0, T_1) \to \mathbf{L}^2(\Omega)^n$이 연속이며, $v : [0, T_1) \to V$가 노름 $\lVert \mathsf{D} \cdot \rVert$로 연속이라 하자. 다음의 (i)이나 (ii)가 성립한다고 하자.
   - (i) 모든 $\varphi \in \mathcal{V}$와 $t \in [0, T_1)$에서, $z = J_\Omega\varphi$로 두면
     $$
     \begin{aligned}
     &\langle v(t), z \rangle - \langle v(0), z \rangle \\
     &\ = \int_0^t\bigl(-\nu\langle \mathsf{D}v, \mathsf{D}z \rangle \\
     &\qquad\quad - b(v, v, z) \\
     &\qquad\quad + \langle f, z \rangle\bigr)\,ds
     \end{aligned}
     $$
     이다.
   - (ii) $v$는 $(0, T_1)$에서 $H$의 값을 갖는 함수로 연속미분가능하고, 모든 $\varphi \in \mathcal{V}$와 $t \in (0, T_1)$에서, $z = J_\Omega\varphi$로 두면
     $$
     \begin{aligned}
     &\langle v'(t), z \rangle = -\nu\langle \mathsf{D}v, \mathsf{D}z \rangle \\
     &\quad - b(v, v, z) + \langle f, z \rangle
     \end{aligned}
     $$
     이다.

   그러면 $0 < T < T_1$인 모든 $T$에서 $v$는 $[0, T]$에서의 좋은 해이다. $u$가 처음 속도가 $v(0)$이고 힘이 $f$인 $[0, T]$에서의 르레–호프 약한 해이면 $[0, T]$에서 $u = v$이다. 특히 (P)에서 힘이 $0$이면, 처음 속도가 $v(0)$인 $[0, \infty)$에서의 모든 르레–호프 약한 해는 $[0, T_1)$에서 $v$와 같다.
4. (**도중에서 만나는 좋은 해**) $f : [0, \infty) \to \mathbf{L}^2(\Omega)^n$이 연속이고, $u$와 $S$가 [[existence-of-leray-hopf-solutions|르레–호프 약한 해의 존재]]의 (2)의 해와 (4)의 영집합이며, $a \in [0, \infty) - S$라 하자. $v$가 (3)의 가정을 힘 $f(a + s)$로 만족하고 $v(0) = u(a)$이면, 모든 $s \in [0, T_1)$에서 $u(a + s) = v(s)$이다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$, with the frames (D) and (P), $(\mathcal{V}, V, H)$, $b$ and the constant $c_n$ as before (in (D), $c_2 = 2^{-1/2}$, $c_3 = 3^{-3/4}$). Let $T > 0$ and $f \in C([0, T]; \mathbf{L}^2(\Omega)^n)$.

**Good solution.** In this item a weak solution $v$ on $[0, T]$ with force $f$ is called good if $\lVert \mathsf{D}v \rVert^4$ is integrable on $[0, T]$. Put $\beta_v = \frac{c_2^2}{2\nu}\lVert \mathsf{D}v \rVert^2$ for $n = 2$ and $\beta_v = \frac{27c_3^4}{128\nu^3}\lVert \mathsf{D}v \rVert^4$ for $n = 3$; in (D) the coefficients are $\frac{1}{4\nu}$ and $\frac{1}{128\nu^3}$.

1. (Energy equality) A good solution $v$ lies in $C([0, T]; H)$ and satisfies $\frac12\lVert v(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}v \rVert^2 = \frac12\lVert v(a) \rVert^2 + \int_a^t\langle f, v \rangle$ for $0 \le a \le t \le T$; so it is a Leray–Hopf weak solution.
2. (Difference and coincidence) If $v$ is good and $u$ is a Leray–Hopf weak solution on $[0, T]$ with the same force, then $\lVert u(t) - v(t) \rVert^2 \le \lVert u(0) - v(0) \rVert^2\exp(\int_0^t\beta_v)$. In particular $u(0) = v(0)$ implies $u = v$: if there is a good solution, it is the only Leray–Hopf weak solution on $[0, T]$ with its initial velocity and force.
3. (Solutions with continuous gradient) Let $0 < T_1 \le \infty$, let $f : [0, T_1) \to \mathbf{L}^2(\Omega)^n$ be continuous and let $v : [0, T_1) \to V$ be continuous for the norm $\lVert \mathsf{D} \cdot \rVert$. Assume (i) the weak identity $\langle v(t), z \rangle - \langle v(0), z \rangle = \int_0^t(-\nu\langle \mathsf{D}v, \mathsf{D}z \rangle - b(v, v, z) + \langle f, z \rangle)$ for all $z = J_\Omega\varphi$, $\varphi \in \mathcal{V}$, and $t \in [0, T_1)$; or (ii) that $v$ is continuously differentiable on $(0, T_1)$ with values in $H$ and $\langle v', z \rangle = -\nu\langle \mathsf{D}v, \mathsf{D}z \rangle - b(v, v, z) + \langle f, z \rangle$ there for all such $z$. Then $v$ is a good solution on $[0, T]$ for every $0 < T < T_1$, and every Leray–Hopf weak solution on $[0, T]$ with initial velocity $v(0)$ and force $f$ equals $v$ on $[0, T]$. In particular, in (P) with zero force every Leray–Hopf weak solution on $[0, \infty)$ with initial velocity $v(0)$ equals $v$ on $[0, T_1)$.
4. (A good solution met on the way) Let $f : [0, \infty) \to \mathbf{L}^2(\Omega)^n$ be continuous, let $u$ and $S$ be the solution of (2) and the null set of (4) of the item on existence, and let $a \in [0, \infty) - S$. If $v$ satisfies the hypotheses of (3) with force $f(a + \cdot)$ and $v(0) = u(a)$, then $u(a + s) = v(s)$ for all $s \in [0, T_1)$.
:::

## 직관

3차원에서 르레–호프 약한 해가 처음 속도와 힘만으로 정해지는지는 이 항목에서 답하지 않습니다. 힘이 없는 전체 공간 $\mathbb{R}^3$에서는 아니라는 컴퓨터 보조 증명이 프리프린트(Hou, Wang, Yang, arXiv:2509.25116)로 나와 있지만, 이 사이트는 그 증명을 확인하지 않았고 그 글의 공간은 이 항목의 유계 영역이나 주기 상자가 아닙니다. 그러나 둘 가운데 하나가 조금 더 좋으면 둘은 같습니다. 나쁜 쪽이 얼마나 나쁜지는 묻지 않고, 에너지 부등식을 만족한다는 것만 씁니다.

방법은 두 해의 차의 에너지를 셋으로 나누어 계산하는 것입니다.
$$
\lVert u - v \rVert^2 = \lVert u \rVert^2 + \lVert v \rVert^2 - 2\langle u, v \rangle
$$
에서 첫째는 $u$의 에너지 부등식으로, 둘째는 $v$의 에너지 등식으로 다룹니다. 셋째는 등식이 필요합니다. 앞에 빼기 부호가 있으므로 부등식으로는 방향을 정할 수 없기 때문입니다. $v$가 좋은 해이면 $v$를 $u$의 방정식의 시험장으로, $u$를 $v$의 방정식의 시험장으로 쓸 수 있고 셋째의 등식을 얻습니다. 세 식을 더하면 $v$의 기울기로 재는 항 $b(w, v, w)$만 남습니다.

왜 하필 네제곱일까요? $3$차원에서 길이를 $\lambda$분의 $1$, 시각을 $\lambda^2$분의 $1$로 줄이며 해를 해로 옮기면 $\lVert \mathsf{D}v \rVert^4$은 $\lambda^2$배가 되고 시간은 $\lambda^{-2}$배가 됩니다. 그래서 $\int\lVert \mathsf{D}v \rVert^4$은 크기를 바꾸어도 변하지 않습니다. 에너지가 누르는 $\int\lVert \mathsf{D}v \rVert^2$은 크기를 줄일수록 작아지므로, 작은 크기에서 벌어지는 일을 막는 힘이 없습니다.

[[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]]는 주기 상자에서 기울기가 연속인 해를 만듭니다. 그런 해가 있는 동안은 (3)에 의해 약한 해를 어떤 방법으로 만들든 같은 흐름을 얻습니다. 갈라질 수 있는 것은 강한 해가 끝난 다음뿐입니다.

## 증명

:::idea
좋은 해에서는 비선형항의 크기의 제곱이 적분가능하므로 에너지 등식이 성립한다. 두 해의 내적에 대한 교차 등식을 쓰고, $u$의 에너지 부등식과 $v$의 에너지 등식을 더해 차의 에너지 부등식을 얻는다. 남는 항을 점성의 항과 $\beta_v\lVert w \rVert^2$으로 나누고 그론월 부등식을 쓴다.
:::

:::hint
$b(u, u, v) + b(v, v, u)$를 $w = u - v$로 적으세요.
:::

:::hint
$K, y \ge 0$일 때 $Ky^{3/2} - 2\nu y^2$의 최댓값은 $\frac{27K^4}{2048\nu^3}$입니다.
:::

:::proof
$N$과 $\kappa$는 삼중선형 형식의 것이다. $h \in V$이면 $N(h)^2 \le \kappa\lVert \mathsf{D}h \rVert^2$이고 $N(h)^2 \le c_n\lVert h \rVert^{(4-n)/2}\lVert \mathsf{D}h \rVert^{n/2}$이다.

**1의 증명.** 르레–호프 약한 해의 (1)에서처럼 $g'_k = -b(v, v, e_k) + \langle f, e_k \rangle$로 둔다. $y = \sum_{k \le K}y_ke_k$이면 $Z_v$ 밖에서
$$
\begin{aligned}
&\Bigl(\sum_{k=1}^{K}g'_ky_k\Bigr)^2 \\
&\ \le 2\Bigl(\kappa^2\lVert \mathsf{D}v \rVert^4 + \frac{\lVert f \rVert^2}{\lambda_1}\Bigr)\sum_{k=1}^{K}\lambda_ky_k^2
\end{aligned}
$$
이고 괄호는 적분가능하다. [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (3)을 쓴다. $G_v = -b(v, v, v) + \langle f, v \rangle = \langle f, v \rangle$이다.

**2의 증명: 교차 등식.** $u$의 계수를 $g_k = -b(u, u, e_k) + \langle f, e_k \rangle$로 쓰고, $[0, T]$에서 $\lVert u \rVert, \lVert v \rVert \le R$라 하자. $s \notin Z_u \cup Z_v$이면 모든 $K$에서
$$
\begin{aligned}
&\Bigl|\sum_{k=1}^{K}g_kc_k(v)\Bigr| \\
&\ = |-b(u, u, P_Kv) + \langle f, P_Kv \rangle| \\
&\ \le N(u)^2\lVert \mathsf{D}v \rVert + R\lVert f \rVert, \\
&\Bigl|\sum_{k=1}^{K}g'_kc_k(u)\Bigr| \\
&\ \le N(v)^2\lVert \mathsf{D}u \rVert + R\lVert f \rVert
\end{aligned}
$$
이다. $x, y \ge 0$이면 $x^{n/2}y \le 1 + x^2 + y^4$이므로 첫 줄의 $N(u)^2\lVert \mathsf{D}v \rVert$는 $c_nR^{(4-n)/2}(1 + \lVert \mathsf{D}u \rVert^2 + \lVert \mathsf{D}v \rVert^4)$ 이하이고, 둘째 줄의 $N(v)^2\lVert \mathsf{D}u \rVert$는 $\kappa^2\lVert \mathsf{D}v \rVert^4 + \lVert \mathsf{D}u \rVert^2$ 이하이다. 모두 적분가능하다. 두 부분합은 $K \to \infty$일 때 $-b(u, u, v) + \langle f, v \rangle$와 $-b(v, v, u) + \langle f, u \rangle$로 수렴한다. $w = u - v$로 두면 삼중선형 형식의 (4)에 의해 두 극한의 합은 $b(w, v, w) + \langle f, u + v \rangle$이다. 계수로 적은 에너지 등식의 (4)의 (i)에서
$$
\begin{aligned}
&\langle u(t), v(t) \rangle + 2\nu\int_0^t\langle \mathsf{D}u, \mathsf{D}v \rangle \\
&\ = \langle u(0), v(0) \rangle \\
&\quad + \int_0^t\bigl(b(w, v, w) + \langle f, u + v \rangle\bigr)
\end{aligned}
$$
이다.

**2의 증명: 차의 에너지.** $u$의 에너지 부등식의 두 배와 (1)의 두 배를 더하고 교차 등식의 두 배를 뺀다. 힘의 항은 모두 지워지고
$$
\begin{aligned}
&\lVert w(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}w \rVert^2 \\
&\quad \le \lVert w(0) \rVert^2 - 2\int_0^tb(w, v, w)
\end{aligned}
$$
이다. 이 부등식을 $(*)$라 하자. 거의 모든 시각에서 삼중선형 형식의 (4)에 의해
$$
\begin{aligned}
&2|b(w, v, w)| \\
&\ \le 2c_n\lVert w \rVert^{(4-n)/2}\lVert \mathsf{D}w \rVert^{n/2}\lVert \mathsf{D}v \rVert
\end{aligned}
$$
이다. $n = 2$이면 이것은 $2\nu\lVert \mathsf{D}w \rVert^2 + \frac{c_2^2}{2\nu}\lVert \mathsf{D}v \rVert^2\lVert w \rVert^2$ 이하이다. $n = 3$이면 $K = 2c_3\lVert w \rVert^{1/2}\lVert \mathsf{D}v \rVert$로 두자. $y \ge 0$의 함수 $Ky^{3/2} - 2\nu y^2$은 $y^{1/2} = \frac{3K}{8\nu}$에서 최댓값
$$
\frac{K}{4}\Bigl(\frac{3K}{8\nu}\Bigr)^3 = \frac{27K^4}{2048\nu^3}
$$
을 갖고, 이것은 $\frac{27c_3^4}{128\nu^3}\lVert \mathsf{D}v \rVert^4\lVert w \rVert^2$이다. 어느 경우에나 $2|b(w, v, w)| \le 2\nu\lVert \mathsf{D}w \rVert^2 + \beta_v\lVert w \rVert^2$이다. $w \in \mathcal{W}_T$이므로 계수로 적은 에너지 등식의 (1)의 (ii)에 의해 $\beta_v\lVert w \rVert^2$은 적분가능하고, $(*)$에서
$$
\lVert w(t) \rVert^2 \le \lVert w(0) \rVert^2 + \int_0^t\beta_v\lVert w \rVert^2
$$
이다. 같은 항목의 (5)의 (i)을 쓴다. $\lVert w \rVert^2$이 연속일 필요는 없다.

**3의 증명.** $0 < T < T_1$이라 하자. [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (1)의 (ii)에 의해 $v \in C([0, T]; V)$는 $\mathcal{W}_T$의 원소이고, $\lVert \mathsf{D}v \rVert^4$은 연속이므로 적분가능하다. (i)이 성립하면 정의에 의해 약한 해이다. (ii)가 성립한다고 하자. [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 (2)의 (i)에 의해 $\langle v(t), z \rangle$의 도함수는 적힌 오른쪽이고, 이것은 $[0, T_1)$까지 연속으로 늘어난다. $0 < \delta < t$에서 $[\delta, t]$에서 적분하고 $\delta \to 0$으로 보내면 (i)을 얻는다. 뒤의 말은 (2)이다. 마지막 말은 $t < T < T_1$인 $T$를 잡아 쓴다.

**4의 증명.** 존재 항목의 (4)에 의해 $s$에서의 값이 $u(a + s)$인 함수는 처음 속도가 $u(a) = v(0)$이고 힘이 $f(a + s)$인 르레–호프 약한 해이다. (3)을 쓴다.
:::

## 예시와 반례

:::example[평면의 소용돌이를 3차원에서 보기]
$n = 3$인 주기 상자에서
$$
v(x, t) = e^{-2\nu t}\begin{pmatrix} \sin x_1\cos x_2 \\ -\cos x_1\sin x_2 \\ 0 \end{pmatrix}
$$
은 힘이 없는 방정식의 매끄러운 해입니다([[taylor-green-vortex|테일러–그린 소용돌이]]에 셋째 좌표를 붙인 것입니다). $\lVert v(0) \rVert^2 = 4\pi^3$, $\lVert \mathsf{D}v(t) \rVert^2 = 8\pi^3e^{-4\nu t}$이므로
$$
\int_0^\infty\lVert \mathsf{D}v \rVert^4\,dt = \frac{64\pi^6}{8\nu} = \frac{8\pi^6}{\nu}
$$
입니다. 그러므로 이 속도에서 시작하는 3차원의 르레–호프 약한 해는 이것뿐입니다. 처음에 셋째 방향의 변화가 없으면, 아무 데서도 주지 않은 셋째 방향의 변화가 저절로 생기지 않습니다. 조금 다른 속도에서 시작한 르레–호프 약한 해와의 차도 (2)에 의해 모든 시각에 처음 차의 상수배로 눌립니다.
:::

:::example[계수를 확인하기]
(D)이고 $n = 3$일 때 $c_3^4 = 3^{-3} = \frac{1}{27}$이므로 $\frac{27c_3^4}{128} = \frac{1}{128}$입니다. $\nu = 1$이고 $[0, 1]$에서 $\lVert \mathsf{D}v \rVert = 4$이면 $\int_0^1\beta_v = \frac{256}{128} = 2$이고, 두 해의 차는 시각 $1$까지 처음의 $e$배를 넘지 않습니다.
:::

:::counterexample[소산의 적분만으로는 네제곱이 눌리지 않는다]
$\lVert \mathsf{D}v(s) \rVert$가 $s^{-1/4}$처럼 움직이면 제곱의 적분은 $\int_0^1s^{-1/2}\,ds = 2$로 유한하지만 네제곱의 적분은 $\int_0^1s^{-1}\,ds = \infty$입니다. 그래서 르레–호프 약한 해라는 것만으로 좋은 해라고 말할 수 없습니다. 이것은 두 조건이 다르다는 것을 보이는 숫자이고, 이렇게 움직이는 해가 실제로 있다는 말은 아닙니다.
:::

:::remark[무엇이 남아 있는가]
$n = 3$이고 힘이 없을 때, 처음 속도가 매끄러우면 어떤 $[0, T]$에서나 좋은 해가 있는지는 풀리지 않은 문제입니다. 처음 속도가 $H$의 원소이기만 할 때 좋은 해가 있다고도 말하지 않습니다. 두 르레–호프 약한 해 가운데 어느 쪽도 좋은 해가 아니면 이 정리는 아무것도 말하지 않습니다. 또 (2)에서 $u$의 에너지 부등식을 빼면 증명이 통하지 않습니다. $n = 2$이면 모든 약한 해가 에너지 등식을 만족하므로 [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]가 더 많은 것을 말합니다.
:::

## 확인 질문

:::check[u 와 v 의 역할을 바꾸어 β 를 u 의 기울기로 적을 수 있는가?]
$b(w, v, w) = b(w, u, w)$이므로 $(*)$의 항은 그렇게 적을 수 있습니다. 그러나 $u$가 좋은 해가 아니면 $\lVert \mathsf{D}u \rVert^4$이 적분가능한지 알 수 없어 그론월 부등식을 쓸 수 없습니다. 좋은 쪽의 기울기로 적어야 합니다.
:::

:::check[증명에서 v 의 에너지 등식을 부등식으로 바꾸어도 되는가?]
$(*)$를 얻는 데는 $v$의 에너지 부등식만으로도 됩니다. 등식이 꼭 필요한 것은 교차 항입니다. 그 등식에서 $v$가 좋은 해라는 가정을 씁니다.
:::

:::check[(4)에서 a 가 S 에 들지 않는다는 조건은 어디에 쓰는가?]
시각 $a$에서 다시 시작한 $u$가 르레–호프 약한 해라는 데 씁니다. $a$에서 시작하는 에너지 부등식이 없으면 (2)를 쓸 수 없습니다.
:::
