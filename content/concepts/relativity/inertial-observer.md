---
title: 관성 관찰자와 4-속도
title_en: Inertial Observers and Four-Velocities
aliases: [관성 관찰자, 관찰자, 4-속도, 세계선, 관성 좌표, inertial observer, four-velocity, world line, 4-velocity]
kind: definition
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 길이가 1 인 미래 벡터를 4-속도라 하고, 시공간의 점 하나와 4-속도 하나의 짝을 관성 관찰자라 한다. 관찰자는 시공간의 점을 자기 시각과 공간 부분으로 나누어 잰다. 부스트는 이 측정값을 좌표로 적는 행렬이고, 어느 관찰자가 재어도 빛의 빠르기는 1이다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, lorentz-boost, orthochronous-lorentz-group, pseudo-orthonormal-basis, orthogonal-matrix, reversed-cauchy-schwarz-inequality, lorentz-group]
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "3.1절, 따름정리 12와 그 다음 문단, p.27; 보조정리 9의 증명과 식 (49), p.24–25"
    checked: original
    note: "출처는 p.27 에서 'timelike line' 과 'inertial observer' 를 같은 말로 쓰겠다고 한다. 이 항목은 세계선 위의 기준점과 4-속도까지 정해서 시계의 영점이 있는 짝으로 둔다. 시각과 공간 부분으로 나누는 것은 (49) 앞에서 시간꼴 v 에 나란한 쪽과 직교하는 쪽으로 나누는 것과 같다. 출처의 형식은 시간 쪽이 양수이다."
  - ref: zakamska-special-relativity
    loc: "4.3절 Interval and proper time, 식 (4.1)–(4.2), p.39; 6.3절, 식 (6.8), p.53"
    checked: original
    note: "출처의 (6.8)은 4-속도를 아주 가까운 두 점의 차를 고유 시간으로 나눈 것으로 정하고, 그 성분이 γc 와 γu 이다. 이 항목의 (4)에서 c = 1 로 둔 것이다. 출처의 간격 (4.1)은 부호가 이 항목의 q 와 반대이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 표준기저 $e_0, \dots, e_n$, 표기 $x = (x_0, \mathbf{x})$는 [[minkowski-form|민코프스키 공간]]의 것이다. 미래 벡터와 빛꼴은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. $L_u$와 로런츠 인자 $\gamma$는 [[lorentz-boost|로런츠 부스트]], $\operatorname{O}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. $\mathbb{R}^{1+n}$의 원소를 시공간의 점이라고도 부른다.

**4-속도와 관성 관찰자.** $q(u) = -1$인 미래 벡터 $u$를 **4-속도**(four-velocity)라 한다. 시공간의 점 $p$와 4-속도 $u$의 순서쌍 $(p, u)$를 **관성 관찰자**(inertial observer)라 하고, 집합 $\{p + \tau u : \tau \in \mathbb{R}\}$을 그 **세계선**(world line)이라 한다. 아래에서는 관성 관찰자를 관찰자로 줄여 쓴다.

**관찰자가 재는 것.** $(p, u)$가 관찰자이고 $x$가 시공간의 점일 때
$$
\begin{aligned}
t_{p,u}(x) &= -\eta(x - p, u), \\
r_{p,u}(x) &= x - p - t_{p,u}(x)\,u
\end{aligned}
$$
를 차례로 관찰자 $(p, u)$가 재는 $x$의 **시각**과 **공간 부분**이라 한다. 두 점 $x$, $y$에 대하여 $t_{p,u}(y) - t_{p,u}(x)$를 $x$에서 $y$까지의 **시간 차**,
$$
\sqrt{q\bigl(r_{p,u}(y) - r_{p,u}(x)\bigr)}
$$
를 두 점의 **공간 거리**라 한다. 아래 (1)에 의해 근호 안은 $0$ 이상이다. 시간 차가 $0$이면 $x$, $y$가 이 관찰자에게 **동시**(simultaneous)라 하고, 공간 거리가 $0$이면 이 관찰자에게 **같은 곳**에 있다고 한다.

다음이 성립한다. 아래에서 $(p, u)$는 관찰자이고 $x$, $y$는 시공간의 점이다.

1. (시간과 공간으로 나누기)
   - (i) $r_{p,u}(x) \in u^{\perp}$이다. $x = p + tu + r$인 실수 $t$와 $r \in u^{\perp}$은 하나씩뿐이고, $t = t_{p,u}(x)$, $r = r_{p,u}(x)$이다.
   - (ii) $y \in u^{\perp}$이면 $q(y) \ge 0$이고, $q(y) = 0$인 것은 정확히 $y = 0$일 때이다.
   - (iii) 시간 차는 $-\eta(y - x, u)$이고 공간 부분의 차는 $(y - x) + \eta(y - x, u)\,u$이다. 따라서 시간 차와 공간 거리는 $p$를 고르는 방법에 따르지 않는다. 시간 차가 $T$이고 공간 거리가 $D$이면 $q(y - x) = -T^2 + D^2$이다.
   - (iv) $x$가 세계선 위에 있는 것은 정확히 $r_{p,u}(x) = 0$일 때이고, $x = p + \tau u$의 시각은 $\tau$이다.
2. (표준 관찰자) $(0, e_0)$은 관찰자이다. 이 관찰자가 재는 $x$의 시각은 $x_0$, 공간 부분은 $(0, \mathbf{x})$이고, $x$, $y$의 공간 거리는 $\lVert \mathbf{y} - \mathbf{x} \rVert$이다. 이 관찰자를 **표준 관찰자**라 한다.
3. (관찰자의 좌표)
   - (i) $(t, \mathbf{s}) = L_u^{-1}(x - p)$이면 $t = t_{p,u}(x)$이고
     $$
     \begin{aligned}
     r_{p,u}(x) &= s_1 L_u e_1 + \cdots \\
     &\quad + s_n L_u e_n
     \end{aligned}
     $$
     이다. $y$의 것을 $(t', \mathbf{s}')$이라 하면 공간 거리는 $\lVert \mathbf{s}' - \mathbf{s} \rVert$이다.
   - (ii) $f_0 = u, f_1, \dots, f_n$이 [[pseudo-orthonormal-basis|유사정규직교 기저]]이고 $x - p = t f_0 + b_1 f_1 + \cdots + b_n f_n$이면 $\mathbf{b} = R\mathbf{s}$이다. 여기서 $\mathbf{s}$는 (i)의 것이고 $R$은 $x$와 $p$에 따르지 않는 $n \times n$ [[orthogonal-matrix|직교행렬]]이다.
4. (일정한 속도로 움직이는 점) $\mathbf{a}, \mathbf{v} \in \mathbb{R}^n$이고 $\lVert \mathbf{v} \rVert < 1$이며 $\gamma$가 $\mathbf{v}$의 로런츠 인자이면, 집합 $\{(t, \mathbf{a} + t\mathbf{v}) : t \in \mathbb{R}\}$은 관찰자 $\bigl((0, \mathbf{a}), \gamma(1, \mathbf{v})\bigr)$의 세계선이다. 거꾸로 모든 관찰자의 세계선은 이런 꼴이고 $\mathbf{v} = \mathbf{u}/u_0$이다.
5. (빛의 빠르기) $k \in \mathbb{R}^{1+n}$이 미래 빛꼴 벡터인 것은 정확히
   $$
   \begin{aligned}
   &k = \omega(u + w), \quad \omega > 0, \\
   &w \in u^{\perp}, \quad q(w) = 1
   \end{aligned}
   $$
   인 실수 $\omega$와 $w$가 있을 때이다. 이때 $\omega = -\eta(k, u)$이고 $w$도 하나뿐이다. 따라서 $y - x$가 미래 빛꼴 벡터이면 모든 관찰자에게 $x$에서 $y$까지의 시간 차와 공간 거리는 서로 같은 양수이다.
6. (로런츠 변환) $\Lambda \in \operatorname{O}^{+}(1, n)$이고 $a \in \mathbb{R}^{1+n}$이라 하자. $(\Lambda p + a, \Lambda u)$도 관찰자이고, 이 관찰자가 재는 $\Lambda x + a$의 시각은 $t_{p,u}(x)$, 공간 부분은 $\Lambda r_{p,u}(x)$이다. 따라서 $\Lambda x + a$, $\Lambda y + a$의 시간 차와 공간 거리는 $(p, u)$가 재는 $x$, $y$의 것과 같다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$, $q$, the standard basis $e_0, \dots, e_n$ and the notation $x = (x_0, \mathbf{x})$ are those of Minkowski space $\mathbb{R}^{1+n}$, and $u^{\perp}$ is the orthogonal complement with respect to $\eta$. $L_u$ is the boost of $u$, $\gamma$ is the Lorentz factor, and $\operatorname{O}^{+}(1, n)$ is the group of orthochronous Lorentz transformations. Elements of $\mathbb{R}^{1+n}$ are also called points of spacetime.

**Four-velocities and inertial observers.** A future vector $u$ with $q(u) = -1$ is called a **four-velocity**. An ordered pair $(p, u)$ of a point $p$ of spacetime and a four-velocity $u$ is called an **inertial observer**, or observer for short, and the set $\{p + \tau u : \tau \in \mathbb{R}\}$ is its **world line**.

**What an observer measures.** For an observer $(p, u)$ and a point $x$ of spacetime,
$$
\begin{aligned}
t_{p,u}(x) &= -\eta(x - p, u), \\
r_{p,u}(x) &= x - p - t_{p,u}(x)\,u
\end{aligned}
$$
are called the **time** and the **spatial part** of $x$ measured by $(p, u)$. For two points $x$, $y$, the number $t_{p,u}(y) - t_{p,u}(x)$ is the **time difference** from $x$ to $y$, and
$$
\sqrt{q\bigl(r_{p,u}(y) - r_{p,u}(x)\bigr)}
$$
is the **spatial distance** of the two points. By (1) below the number under the root is nonnegative. If the time difference is $0$, then $x$ and $y$ are **simultaneous** for this observer. If the spatial distance is $0$, they are **at the same place** for this observer.

The following hold, where $(p, u)$ is an observer and $x$, $y$ are points of spacetime.

1. (Splitting into time and space)
   - (i) $r_{p,u}(x) \in u^{\perp}$. There is exactly one real number $t$ and exactly one $r \in u^{\perp}$ with $x = p + tu + r$, namely $t = t_{p,u}(x)$ and $r = r_{p,u}(x)$.
   - (ii) If $y \in u^{\perp}$, then $q(y) \ge 0$, and $q(y) = 0$ if and only if $y = 0$.
   - (iii) The time difference is $-\eta(y - x, u)$ and the difference of the spatial parts is $(y - x) + \eta(y - x, u)\,u$. Hence time differences and spatial distances do not depend on the choice of $p$. If the time difference is $T$ and the spatial distance is $D$, then $q(y - x) = -T^2 + D^2$.
   - (iv) $x$ lies on the world line if and only if $r_{p,u}(x) = 0$, and the time of $x = p + \tau u$ is $\tau$.
2. (Standard observer) $(0, e_0)$ is an observer. It measures the time $x_0$ and the spatial part $(0, \mathbf{x})$ of $x$, and the spatial distance of $x$ and $y$ is $\lVert \mathbf{y} - \mathbf{x} \rVert$. It is called the **standard observer**.
3. (Coordinates of an observer)
   - (i) If $(t, \mathbf{s}) = L_u^{-1}(x - p)$, then $t = t_{p,u}(x)$ and
     $$
     \begin{aligned}
     r_{p,u}(x) &= s_1 L_u e_1 + \cdots \\
     &\quad + s_n L_u e_n .
     \end{aligned}
     $$
     If $(t', \mathbf{s}')$ belongs to $y$, the spatial distance is $\lVert \mathbf{s}' - \mathbf{s} \rVert$.
   - (ii) If $f_0 = u, f_1, \dots, f_n$ is a pseudo-orthonormal basis and $x - p = t f_0 + b_1 f_1 + \cdots + b_n f_n$, then $\mathbf{b} = R\mathbf{s}$, where $\mathbf{s}$ is as in (i) and $R$ is an orthogonal $n \times n$ matrix independent of $x$ and $p$.
4. (Points moving with constant velocity) If $\mathbf{a}, \mathbf{v} \in \mathbb{R}^n$, $\lVert \mathbf{v} \rVert < 1$ and $\gamma$ is the Lorentz factor of $\mathbf{v}$, then $\{(t, \mathbf{a} + t\mathbf{v}) : t \in \mathbb{R}\}$ is the world line of the observer $\bigl((0, \mathbf{a}), \gamma(1, \mathbf{v})\bigr)$. Conversely, the world line of every observer has this form, with $\mathbf{v} = \mathbf{u}/u_0$.
5. (Speed of light) $k \in \mathbb{R}^{1+n}$ is a lightlike future vector if and only if
   $$
   \begin{aligned}
   &k = \omega(u + w), \quad \omega > 0, \\
   &w \in u^{\perp}, \quad q(w) = 1
   \end{aligned}
   $$
   for some real number $\omega$ and some $w$. In this case $\omega = -\eta(k, u)$, and $w$ is unique as well. Hence, if $y - x$ is a lightlike future vector, then for every observer the time difference from $x$ to $y$ and the spatial distance are the same positive number.
6. (Lorentz transformations) Let $\Lambda \in \operatorname{O}^{+}(1, n)$ and $a \in \mathbb{R}^{1+n}$. Then $(\Lambda p + a, \Lambda u)$ is also an observer. It measures the time $t_{p,u}(x)$ and the spatial part $\Lambda r_{p,u}(x)$ of $\Lambda x + a$. Hence the time difference and the spatial distance of $\Lambda x + a$ and $\Lambda y + a$ equal those of $x$ and $y$ measured by $(p, u)$.
:::

## 직관

시계를 하나 들고 아무 힘도 받지 않은 채 떠 있는 사람을 생각해 봅시다. 이 사람이 시공간에 남기는 자취가 세계선이고, 곧은 직선입니다. 직선의 방향 벡터 가운데 길이가 $1$이고 미래를 향하는 것이 4-속도 $u$입니다. 길이를 $1$로 맞추었으므로 $p + \tau u$는 시계가 $\tau$를 가리키는 순간입니다. $p$는 시계를 $0$에 맞춘 순간입니다.

관찰자는 시공간의 점 $x$를 두 가지로 나누어 적습니다. 언제 일어났는가가 $t_{p,u}(x)$이고, 어디에서 일어났는가가 $r_{p,u}(x)$입니다. 시간 축 $u$에 직교하는 방향이 이 사람의 공간입니다. 내적공간에서 벡터를 한 방향과 그 직교 여공간으로 나누는 것과 같은 계산이고, $q(u) = -1$이어서 부호만 하나 바뀝니다.

$u$가 다르면 나누는 방법도 다릅니다. 그래서 시간 차와 공간 거리는 관찰자마다 다르게 나옵니다. 누구에게나 같은 것은 둘을 합친 $-T^2 + D^2$입니다. 빛의 신호로 이어진 두 점에서는 이 값이 $0$이므로 $T = D$이고, 간 거리를 걸린 시간으로 나눈 빠르기는 늘 $1$입니다.

빛의 빠르기를 $c$로 적는 책과 견주려면 이 강의의 시간을 $c$에 시간을 곱한 것으로, 속도를 $c$로 나눈 속도로 읽으면 됩니다.

## 성질의 증명

:::proof
"형식의 ($k$)"는 [[minkowski-form|민코프스키 공간]], "역CS의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]]의 번호이다. $t = t_{p,u}(x)$, $r = r_{p,u}(x)$로 쓴다.

**(1)의 증명.** $\eta(u, u) = -1$이므로
$$
\begin{aligned}
\eta(r, u) &= \eta(x - p, u) - t\,\eta(u, u) \\
&= -t + t = 0
\end{aligned}
$$
이다. 거꾸로 $x = p + t'u + r'$이고 $r' \in u^{\perp}$이면 $\eta(x - p, u) = -t'$이므로 $t' = t$이고 $r' = r$이다. (ii)는 $u$가 시간꼴이므로 역CS의 (2)이다. (iii)의 앞 두 식은 정의의 두 식을 $y$와 $x$에서 빼면 나온다. 그 식에 $p$가 들어 있지 않다. $y - x = Tu + d$이고 $d = r_{p,u}(y) - r_{p,u}(x) \in u^{\perp}$이므로 형식의 (3)에 의해
$$
\begin{aligned}
q(y - x) &= T^2 q(u) + 2T\eta(u, d) + q(d) \\
&= -T^2 + D^2
\end{aligned}
$$
이다. (iv)는 (i)의 유일성에서 나온다.

**(2)의 증명.** $q(e_0) = -1$이고 $e_0$의 시간 성분은 $1$이다. 형식의 (1)에 의해 $-\eta(x, e_0) = x_0$이므로 공간 부분은 $x - x_0 e_0 = (0, \mathbf{x})$이고, $q(0, \mathbf{y} - \mathbf{x}) = \lVert \mathbf{y} - \mathbf{x} \rVert^2$이다.

**(3)의 증명.** 부스트의 (3)에 의해 $L_u$는 로런츠 변환이고 $L_u e_0 = u$이므로, [[lorentz-group|로런츠 군]]의 (1)에 의해 $L_u e_0, \dots, L_u e_n$은 첫 항이 $u$인 유사정규직교 기저이다. $(\sigma, \mathbf{s}) = L_u^{-1}(x - p)$이면 $x - p = \sigma u + s_1 L_u e_1 + \cdots + s_n L_u e_n$이고, $L_u e_j \in u^{\perp}$이므로 (1)의 유일성에 의해 $\sigma = t$이고 나머지가 $r$이다. $y$의 것과의 차의 $q$의 값은 [[pseudo-orthonormal-basis|유사정규직교 기저]]의 (1)에 의해 $\lVert \mathbf{s}' - \mathbf{s} \rVert^2$이다.

$f_0, \dots, f_n$을 열로 하는 행렬을 $F$라 하자. 로런츠 군의 (1)에 의해 $F$는 로런츠 변환이고 $L_u^{-1}F$는 $e_0$을 고정하므로, 로런츠 군의 (6)에 의해 $F = L_u \operatorname{diag}(1, Q)$인 직교행렬 $Q$가 있다. 따라서
$$
\begin{aligned}
F^{-1}(x - p) &= \operatorname{diag}(1, Q)^{-1}(t, \mathbf{s}) \\
&= (t, Q^T\mathbf{s})
\end{aligned}
$$
이고 $R = Q^T$로 두면 된다.

**(4)의 증명.** 부스트의 (8)에 의해 $\gamma(1, \mathbf{v})$는 4-속도이고, $(0, \mathbf{a}) + \tau\gamma(1, \mathbf{v}) = (t, \mathbf{a} + t\mathbf{v})$, $t = \tau\gamma$이다. $\gamma > 0$이므로 $\tau$가 실수 전체를 움직이면 $t$도 실수 전체를 움직인다. 거꾸로 $(p, u)$가 관찰자이면 부스트의 (8)에 의해 $\mathbf{v} = \mathbf{u}/u_0$에서 $\lVert \mathbf{v} \rVert < 1$이고 $u = u_0(1, \mathbf{v})$이다. $\mathbf{a} = \mathbf{p} - p_0\mathbf{v}$로 두면 $p + \tau u = (t, \mathbf{a} + t\mathbf{v})$, $t = p_0 + \tau u_0$이다.

**(5)의 증명.** $k$가 미래 빛꼴 벡터이면 $\omega = -\eta(k, u)$는 역CS의 (1)의 (ii)에 의해 양수이다. $k = \omega u + d$, $d \in u^{\perp}$으로 나누면 (1)의 계산에서 $0 = q(k) = -\omega^2 + q(d)$이므로, $w = \omega^{-1}d$는 $u^{\perp}$의 원소이고 $q(w) = 1$이다. 거꾸로 $k = \omega(u + w)$이면 $q(k) = \omega^2(-1 + 1) = 0$이고, $\eta(k, u) = -\omega < 0$이므로 $k \ne 0$이다. 따라서 $k$는 빛꼴이고 역CS의 (1)의 (ii)에 의해 미래 벡터이다. 유일성은 (1)의 (i)에서 나온다. $y - x = \omega(u + w)$이면 시간 차는 $\omega$이고 공간 부분의 차는 $\omega w$이므로 공간 거리도 $\omega$이다.

**(6)의 증명.** $q(\Lambda u) = q(u) = -1$이고 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 $\Lambda u$는 미래 벡터이다. $(\Lambda x + a) - (\Lambda p + a) = \Lambda(x - p)$이고 $\Lambda$는 $\eta$를 보존하므로 시각은 $-\eta(\Lambda(x - p), \Lambda u) = t$이고, 공간 부분은 $\Lambda(x - p) - t\Lambda u = \Lambda r$이다. 마지막 문장은 $q(\Lambda d) = q(d)$에서 나온다.
:::

## 예시와 반례

:::example[두 관찰자가 같은 점을 잰다]
$n = 1$이고 $u = (\frac{5}{4}, \frac{3}{4})$이라 합시다. $q(u) = -\frac{25}{16} + \frac{9}{16} = -1$이고, (4)에 의해 이것은 표준 관찰자에게 속도 $\frac{3}{5}$로 움직이는 관찰자의 4-속도입니다. 점 $x = (5, 1)$을 관찰자 $(0, u)$가 재면 시각은
$$
\tfrac{5}{4} \cdot 5 - \tfrac{3}{4} \cdot 1 = \tfrac{11}{2}
$$
이고, 공간 부분은 $(5, 1) - \frac{11}{2}(\frac{5}{4}, \frac{3}{4}) = (-\frac{15}{8}, -\frac{25}{8})$이며 $q$의 값은 $\frac{625 - 225}{64} = \frac{25}{4}$입니다. 원점과의 공간 거리는 $\frac{5}{2}$입니다. 표준 관찰자는 시각 $5$, 공간 거리 $1$로 잽니다. 둘 다 $-T^2 + D^2$은 $-24$입니다. 실제로 $-\frac{121}{4} + \frac{25}{4} = -24$입니다.
:::

:::example[빛의 신호]
위의 관찰자 $(0, u)$가 원점에서 $k = (4, 4)$로 가는 빛을 재면 시각은 $\frac{5}{4} \cdot 4 - \frac{3}{4} \cdot 4 = 2$이고 공간 거리도 $2$입니다. 표준 관찰자에게는 시간 차도 공간 거리도 $4$입니다. 걸린 시간도 간 거리도 다르게 재지만 빠르기는 둘 다 $1$입니다.
:::

:::counterexample[시공간의 모든 직선이 세계선은 아니다]
$n = 1$에서 $\{\tau(1, 2) : \tau \in \mathbb{R}\}$은 표준 관찰자가 보기에 시간 $1$마다 $2$씩 나아가는 점의 자취입니다. 방향 벡터의 실수배는 $0$이 아니면 모두 공간꼴이므로 이 직선은 어느 관찰자의 세계선도 아닙니다. 빛의 자취 $\{\tau(1, 1)\}$도 방향 벡터가 빛꼴이어서 길이를 $1$로 맞출 수 없습니다. 빛과 나란히 움직이는 관찰자는 이 정의에 없습니다.
:::

## 확인 질문

:::check[관찰자 $(p, u)$와 $(p + 3u, u)$는 무엇이 다른가?]
세계선이 같고 시계의 영점만 다릅니다. $t_{p+3u,u}(x) = t_{p,u}(x) - 3$이고 공간 부분은 같습니다. 시간 차와 공간 거리는 (1)의 (iii)에 의해 모두 같습니다.
:::

:::check[두 관찰자의 4-속도가 같으면 두 사람은 무엇에 합의하는가?]
모든 두 점의 시간 차와 공간 거리에 합의합니다. 시각과 공간 부분은 기준점이 다른 만큼 일정한 값과 일정한 벡터만큼 다를 수 있습니다. 세계선은 나란한 두 직선이거나 같은 직선입니다.
:::
