---
title: 국소 차수
title_en: Local Degree
aliases: [국소 차수, 점에서의 차수, 사상도의 국소 공식, local degree, degree at a point, sum formula for the degree]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M25"]
level: grad
summary: 유클리드 공간이나 구면의 열린집합에서 정한 연속함수가 점 a 둘레에서 그 값을 a에서만 가질 때, a에서의 국소 호몰로지의 생성원이 몇 배로 가는지를 세는 정수를 국소 차수라 한다. 값 하나의 역상이 유한집합이면 사상도는 그 점들에서의 국소 차수의 합이라는 것을 증명한다. 합성, 호모토피, 국소 위상동형에서의 성질도 보인다.
requires: [relative-singular-homology, local-homology-and-dimension, singular-homology-of-sphere-maps, degree-of-a-sphere-map, excision-theorem, connected-space, homeomorphism, unit-sphere-in-rn]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "10 Excision and applications, Theorem 10.8, pp. 29–30; 35 Finish off the proof of Ȟ^p excision, topological manifolds, fundamental classes, Definition 35.4, p. 105"
    checked: original
    note: "출처에는 사상도와 국소 호몰로지가 따로 나온다. 둘을 잇는 (2)의 합 공식은 이 항목에서 절제 정리와 상대 호몰로지의 직합으로 증명한다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, Degrees 절, tex/homology/cellular.tex:6–75"
    checked: original
    note: "출처의 이 절은 구면의 자기 사상의 사상도를 정하고 예를 든다. 예시 '두 바퀴 도는 함수'의 사상도는 출처의 예 (a)에서 k = 2 인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$은 정수이다. $E$, $E'$, $E''$은 각각 $\mathbb{R}^n$이거나 [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$이다. 셋은 서로 달라도 되지만 $n$은 같다. 표준 국소 생성원 $\tau_x$는 [[local-homology-and-dimension|국소 호몰로지와 차원의 불변성]]의 것이고, 따로 말하지 않으면 정수 계수의 것이다. $H_p(X, A; R)$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것, 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것이다.

**국소 차수.** $U \subseteq E$가 열린집합이고 $f : U \to E'$이 연속이며 $a \in U$라 하자. $a$를 품는 열린집합 $V \subseteq U$가 있어 모든 $x \in V - \{a\}$에서 $f(x) \ne f(a)$이면 $f$가 **$a$에서 값을 고립시킨다**고 한다. 이때 $f$는 쌍의 사상 $(V, V - \{a\}) \to (E', E' - \{f(a)\})$를 주고, 절제에 의해 $\tau_a$는 $H_n(V, V - \{a\})$의 꼭 하나의 원소 $\tau_a^V$의 상이다.
$$
f_*\tau_a^V = d\,\tau_{f(a)}
$$
인 정수 $d$가 정확히 하나 있다. 이 $d$를 $f$의 $a$에서의 **국소 차수**(local degree)라 하고 $\deg(f, a)$로 쓴다.

다음이 성립한다.

1. (잘 정해진다) $\deg(f, a)$는 $V$를 고르는 데 따르지 않는다. 또 다음이 성립한다.
   - (i) $U' \subseteq U$가 $a$를 품는 열린집합이면 $\deg(f|_{U'}, a) = \deg(f, a)$이다. 포함함수 $U \to E$의 $a$에서의 국소 차수는 $1$이다.
   - (ii) $R$가 단위원을 갖는 가환환이면 $R$ 계수에서도 $f_*\tau_a^V = \deg(f, a) \cdot \tau_{f(a)}$이다.
2. (합 공식) $f : \mathbb{S}^n \to \mathbb{S}^n$이 연속이고 $y \in \mathbb{S}^n$이며 $\{x \in \mathbb{S}^n : f(x) = y\}$가 유한집합이면, $f$는 이 집합의 모든 점에서 값을 고립시키고 $f$의 사상도는
   $$
   \sum_{f(a) = y} \deg(f, a)
   $$
   이다. $y$가 $f$의 값이 아니면 합은 $0$이다.
3. (합성) $f : U \to E'$이 $a$에서 값을 고립시키고, $U' \subseteq E'$이 $f(a)$를 품는 열린집합이며 $g : U' \to E''$이 $f(a)$에서 값을 고립시키면, $f(x) \in U'$인 $x \in U$ 전체의 열린집합에서 정한 $g \circ f$는 $a$에서 값을 고립시키고
   $$
   \begin{aligned}
   &\deg(g \circ f, a) \\
   &= \deg(g, f(a)) \cdot \deg(f, a)
   \end{aligned}
   $$
   이다.
4. (호모토피) $V \subseteq E$가 $a$를 품는 열린집합이고 $F : V \times [0, 1] \to E'$이 연속이며 모든 $t \in [0, 1]$에서 $F(a, t) = y$, 모든 $x \in V - \{a\}$와 $t$에서 $F(x, t) \ne y$라 하자. $F_t(x) = F(x, t)$로 쓰면 $\deg(F_0, a) = \deg(F_1, a)$이다.
5. (열린집합 위로 가는 위상동형) $W \subseteq E$와 $W' \subseteq E'$이 열린집합이고 $\psi : W \to W'$이 [[homeomorphism|위상동형사상]]이면 모든 $x \in W$에서 $\deg(\psi, x) \in \{1, -1\}$이고 $\deg(\psi^{-1}, \psi(x)) = \deg(\psi, x)$이다. $W$가 [[connected-space|연결]]이면 $\deg(\psi, x)$는 $x \in W$에 따르지 않는다. $\psi : \mathbb{S}^n \to \mathbb{S}^n$이 위상동형사상이면 모든 $x$에서 $\deg(\psi, x)$는 $\psi$의 사상도이다.
:::

:::english
Let $n \ge 1$ be an integer. Each of $E$, $E'$, $E''$ is $\mathbb{R}^n$ or the unit sphere $\mathbb{S}^n$; they may be different, but $n$ is the same. The standard local generators $\tau_x$ have integer coefficients unless stated otherwise.

**Local degree.** Let $U \subseteq E$ be open, $f : U \to E'$ continuous and $a \in U$. If there is an open set $V \subseteq U$ containing $a$ with $f(x) \ne f(a)$ for all $x \in V - \{a\}$, we say that $f$ **isolates its value at $a$**. Then $f$ gives a map of pairs $(V, V - \{a\}) \to (E', E' - \{f(a)\})$, and by excision $\tau_a$ is the image of exactly one element $\tau_a^V$ of $H_n(V, V - \{a\})$. There is exactly one integer $d$ with $f_*\tau_a^V = d\,\tau_{f(a)}$. It is called the **local degree** of $f$ at $a$ and written $\deg(f, a)$.

The following hold.

1. (Well defined) $\deg(f, a)$ does not depend on the choice of $V$. Moreover:
   - (i) If $U' \subseteq U$ is an open set containing $a$, then $\deg(f|_{U'}, a) = \deg(f, a)$. The inclusion $U \to E$ has local degree $1$ at $a$.
   - (ii) If $R$ is a commutative ring with identity, then $f_*\tau_a^V = \deg(f, a) \cdot \tau_{f(a)}$ also with coefficients in $R$.
2. (Sum formula) If $f : \mathbb{S}^n \to \mathbb{S}^n$ is continuous, $y \in \mathbb{S}^n$ and $\{x \in \mathbb{S}^n : f(x) = y\}$ is finite, then $f$ isolates its value at every point of this set, and the degree of $f$ is $\sum_{f(a) = y} \deg(f, a)$. If $y$ is not a value of $f$, the sum is $0$.
3. (Composition) If $f : U \to E'$ isolates its value at $a$, $U' \subseteq E'$ is an open set containing $f(a)$ and $g : U' \to E''$ isolates its value at $f(a)$, then $g \circ f$, defined on the open set of all $x \in U$ with $f(x) \in U'$, isolates its value at $a$, and $\deg(g \circ f, a) = \deg(g, f(a)) \cdot \deg(f, a)$.
4. (Homotopy) Let $V \subseteq E$ be an open set containing $a$ and $F : V \times [0, 1] \to E'$ continuous with $F(a, t) = y$ for all $t \in [0, 1]$ and $F(x, t) \ne y$ for all $x \in V - \{a\}$ and all $t$. With $F_t(x) = F(x, t)$ we have $\deg(F_0, a) = \deg(F_1, a)$.
5. (Homeomorphisms onto open sets) If $W \subseteq E$ and $W' \subseteq E'$ are open and $\psi : W \to W'$ is a homeomorphism, then $\deg(\psi, x) \in \{1, -1\}$ and $\deg(\psi^{-1}, \psi(x)) = \deg(\psi, x)$ for all $x \in W$. If $W$ is connected, $\deg(\psi, x)$ does not depend on $x \in W$. If $\psi : \mathbb{S}^n \to \mathbb{S}^n$ is a homeomorphism, $\deg(\psi, x)$ is the degree of $\psi$ for every $x$.
:::

## 직관

사상도는 구면 전체가 구면을 몇 번 감는지를 셉니다. 값 $y$를 하나 정해 놓고 보면, $y$에 닿는 점들의 둘레에서만 무슨 일이 일어나는지 보아도 그 수를 알 수 있습니다. 점 $a$ 둘레의 작은 공이 $y$ 둘레를 몇 번, 어느 방향으로 덮는지가 국소 차수이고, 그것을 모두 더하면 사상도입니다.

이 공식에는 미분이 나오지 않습니다. 매끄러운 사상이라면 [[brouwer-degree|브라우어 차수]]에서처럼 정칙값을 골라 미분의 부호를 더할 수 있지만, 여기서는 연속이고 역상이 유한하기만 하면 됩니다. 그 대신 국소 차수는 $1$과 $-1$이 아닌 정수일 수 있습니다.

정의역과 공역을 유클리드 공간과 구면에서 함께 잡은 것은 구면을 좌표로 볼 때마다 국소 차수를 그대로 옮기려는 것입니다. (5)에 의해 연결인 열린집합을 통째로 옮기는 좌표는 어느 점에서나 같은 부호를 가집니다. 그래서 좌표를 거쳐 계산하고 마지막에 부호를 지울 수 있습니다.

## 증명

:::idea
(2)는 $\zeta_n$을 역상의 점들을 모두 뺀 쌍으로 보내면 점마다의 국소 생성원의 합이 된다는 것이다. (5)의 둘째 문장은 둥근 열린집합 위의 모든 점에 통하는 생성원을 써서 국소 차수가 점 가까이에서 일정하다는 것을 보인다.
:::

:::hint
$a_1, \dots, a_m$이 $y$의 역상이면 서로소인 열린 근방 $U_1, \dots, U_m$을 잡고 $H_n(\mathbb{S}^n, \mathbb{S}^n - \{a_1, \dots, a_m\})$을 직합으로 나누십시오.
:::

:::hint
직합의 $k$번째 성분을 $a_i$($i \ne k$)만 뺀 쌍으로 보내면 $0$입니다. $U_k$는 $a_i$를 품지 않습니다.
:::

:::proof
계수를 적지 않으면 $\mathbb{Z}$이다. $E$, $E'$, $E''$은 거리공간이므로 하우스도르프 공간이고 한 점 집합은 닫혀 있다. 절제는 국소 호몰로지와 차원의 불변성의 (1)이고, $d$가 하나뿐인 것은 같은 항목의 (2)이다.

**(1).** $V' \subseteq V$가 $a$를 품는 열린집합이면 $\tau_a^{V'}$의 $H_n(V, V - \{a\})$에서의 상은 $\tau_a$로 가므로 $\tau_a^V$이다. 그러므로 $f|_{V'}$이 $\tau_a^{V'}$을 보내는 곳과 $f|_V$가 $\tau_a^V$를 보내는 곳은 같다. 조건을 만족하는 두 열린집합 $V_1$, $V_2$에는 $V_1 \cap V_2$를 쓴다. (i)은 여기서 나오고, 포함함수는 $\tau_a^V$를 $\tau_a$로 보낸다.

(ii) $\theta : C(X; \mathbb{Z}) \to C(X; R)$를 특이 단체 $\sigma$마다 $\sigma$를 $\sigma$로 보내는, 덧셈을 지키는 함수라 하자. $\theta$는 $\partial$, $f_\sharp$, 첨가 사상과 맞고 부분공간의 사슬을 부분공간의 사슬로 보내므로, 쌍마다 덧셈을 지키는 함수 $\theta_* : H_p(X, A; \mathbb{Z}) \to H_p(X, A; R)$를 주고 이것은 $f_*$, $\delta_p$와 맞바뀐다. [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 $\zeta_n$은 계수가 $1$과 $-1$인 같은 식의 순환의 류이므로 $\theta_*\zeta_n = \zeta_n$이고, $\omega_n$은 $\delta_n\omega_n = \zeta_{n-1}$로 정해지므로 $\theta_*\omega_n = \omega_n$이다. 따라서 $\theta_*\tau_x = \tau_x$이고 절제와 맞으므로 $\theta_*\tau_a^V = \tau_a^V$이다. $f_*\tau_a^V = d\tau_{f(a)}$에 $\theta_*$를 쓴다.

**(2).** $y$가 $f$의 값이 아니면 $f$는 전사가 아니므로 구면 사이 사상의 사상도의 (3)에 의해 사상도가 $0$이다. $y$의 역상을 $\{a_1, \dots, a_m\}$, $m \ge 1$이라 하자. 하우스도르프 공간의 유한 개의 서로 다른 점이므로 서로소인 열린집합 $U_1, \dots, U_m$을 $a_i \in U_i$가 되게 잡을 수 있다. $f$는 $U_i - \{a_i\}$에서 $y$를 값으로 갖지 않으므로 $a_i$에서 값을 고립시킨다.

$Y = U_1 \cup \cdots \cup U_m$, $K = \{a_1, \dots, a_m\}$이라 하자. $K$는 닫힌집합이고 $Y$는 $K$를 품는 열린집합이므로 [[excision-theorem|절제 정리]]의 (4)에 의해 $H_n(Y, Y - K) \to H_n(\mathbb{S}^n, \mathbb{S}^n - K)$는 동형사상이다. 상대 특이 호몰로지의 (7)을 $X_i = U_i$, $A_i = U_i - \{a_i\}$로 쓰면 $H_n(Y, Y - K)$의 모든 원소는 $H_n(U_i, U_i - \{a_i\})$의 원소의 상의 합이다. 그러므로 $\zeta_n$의 $H_n(\mathbb{S}^n, \mathbb{S}^n - K)$에서의 상 $z$는
$$
\begin{gathered}
z = \sum_{i=1}^{m} (j_i)_*\xi_i, \\
\xi_i \in H_n(U_i, U_i - \{a_i\})
\end{gathered}
$$
의 꼴이다. $j_i : (U_i, U_i - \{a_i\}) \to (\mathbb{S}^n, \mathbb{S}^n - K)$는 포함함수이다.

$i$를 고정하고 이것을 $H_n(\mathbb{S}^n, \mathbb{S}^n - \{a_i\})$로 보낸다. 왼쪽은 $\tau_{a_i}$가 된다. $k \ne i$이면 $U_k \subseteq \mathbb{S}^n - \{a_i\}$이므로 $U_k$의 사슬은 모두 $0$이 되고 $(j_k)_*\xi_k$는 $0$으로 간다. 따라서 $\xi_i$의 상이 $\tau_{a_i}$이고, 곧 $\xi_i = \tau_{a_i}^{U_i}$이다.

$f$는 쌍의 사상 $(\mathbb{S}^n, \mathbb{S}^n - K) \to (\mathbb{S}^n, \mathbb{S}^n - \{y\})$를 준다. $d$를 $f$의 사상도라 하면 사상도와 특이 호몰로지의 (2)에 의해 $f_*\zeta_n = d\zeta_n$이므로, $H_n(\mathbb{S}^n, \mathbb{S}^n - \{y\})$에서
$$
\begin{aligned}
d\,\tau_y &= f_*z = \sum_{i=1}^{m} (f|_{U_i})_*\tau_{a_i}^{U_i} \\
&= \sum_{i=1}^{m} \deg(f, a_i)\,\tau_y
\end{aligned}
$$
이다. $r$을 $r\tau_y$로 보내는 함수는 단사이므로 원하는 등식을 얻는다.

**(3).** $V' \subseteq U'$을 $g$가 $f(a)$를 $f(a)$에서만 $g(f(a))$로 보내는 열린 근방이라 하고, $V \subseteq U$를 $f$에 대하여 그런 $a$의 열린 근방이라 하자. $V_1 = \{x \in V : f(x) \in V'\}$은 $a$를 품는 열린집합이고, $x \in V_1 - \{a\}$이면 $f(x) \in V' - \{f(a)\}$이므로 $g(f(x)) \ne g(f(a))$이다. $f$가 주는 쌍의 사상 $(V_1, V_1 - \{a\}) \to (V', V' - \{f(a)\})$는 $\tau_a^{V_1}$을 어떤 원소로 보내는데, 그 원소의 $H_n(E', E' - \{f(a)\})$에서의 상은 $\deg(f, a)\tau_{f(a)}$이므로 그 원소는 $\deg(f, a)\tau_{f(a)}^{V'}$이다. 여기에 $g_*$를 쓴다.

**(4).** $F$는 $(V, V - \{a\})$에서 $(E', E' - \{y\})$로 가는 쌍의 호모토피이므로 상대 특이 호몰로지의 (3)의 (iii)에 의해 $(F_0)_*\tau_a^V = (F_1)_*\tau_a^V$이다.

**(5).** $\psi$는 단사이므로 모든 점에서 값을 고립시키고 $\psi^{-1}$도 그렇다. (3)과 (1)의 (i)에 의해 $\deg(\psi^{-1}, \psi(x)) \cdot \deg(\psi, x) = 1$이므로 두 정수는 함께 $1$이거나 함께 $-1$이다.

*둘째 문장.* $a \in W$일 때 $a$를 품는 열린집합이 있어 그 위에서 $\deg(\psi, x) = \deg(\psi, a)$임을 보인다. $a$를 중심으로 하는 $E$의 둥근 열린집합 $N$으로서 그 폐포 $\overline{N}$이 $W$에 포함되는 것을 잡는다(반지름이 더 작은 것을 잡으면 된다. $\overline{N}$은 같은 중심과 반지름의 닫힌 공에 포함된다). $E - W$는 닫힌집합이고 $\overline{N} \subseteq W$이므로 $E - W \subseteq E - \overline{N} \subseteq \operatorname{Int}(E - N)$이다. 절제 정리의 (1)에 의해 $H_n(W, W - N) \to H_n(E, E - N)$은 동형사상이다. 국소 호몰로지와 차원의 불변성의 (3)의 $\tau_N$에 대응하는 $H_n(W, W - N)$의 원소를 $u$라 하자. $x \in N$이면 $u$의 $H_n(W, W - \{x\})$에서의 상은 $\tau_x^W$이다.

$\psi(N)$은 $W'$에서, 따라서 $E'$에서 열린집합이므로 $\psi(a)$를 중심으로 하는 $E'$의 둥근 열린집합 $N' \subseteq \psi(N)$이 있다. $\psi$는 쌍의 사상 $(W, W - N) \to (E', E' - \psi(N))$이고 $E' - \psi(N) \subseteq E' - N'$이므로 $u$를 $H_n(E', E' - N')$의 원소 $\psi_*u$로 보낸다. 같은 (3)에 의해 $\psi_*u = k\tau_{N'}$인 정수 $k$가 있다. $x \in N$이고 $\psi(x) \in N'$이면 이 등식을 $H_n(E', E' - \{\psi(x)\})$로 보내어
$$
\deg(\psi, x)\,\tau_{\psi(x)} = k\,\tau_{\psi(x)}
$$
를 얻는다. 곧 $a$를 품는 열린집합 $\{x \in N : \psi(x) \in N'\}$에서 $\deg(\psi, x) = k$이다.

그러므로 $\{x \in W : \deg(\psi, x) = 1\}$과 $\{x \in W : \deg(\psi, x) = -1\}$은 합집합이 $W$이고 서로소인 열린집합이다. $W$가 연결이면 하나는 공집합이다.

*셋째 문장.* $\psi(x)$의 역상은 $\{x\}$이므로 (2)이다.
:::

## 예시와 반례

:::example[두 바퀴 도는 함수]
$q : \mathbb{S}^1 \to \mathbb{S}^1$, $q(x) = (x_1^2 - x_2^2,\ 2x_1x_2)$의 사상도는 $2$입니다. $y = (1, 0)$의 역상은 $(1, 0)$과 $(-1, 0)$입니다. $q(-x) = q(x)$이고 $x$를 $-x$로 보내는 함수의 사상도가 $(-1)^2 = 1$이므로 (3)과 (5)에 의해 두 점에서의 국소 차수는 같습니다. 합이 $2$이므로 둘 다 $1$입니다.
:::

:::example[국소 차수가 2인 점]
$\mathbb{R}^2$의 점을 복소수로 보아 $g(z) = z^2$이라 하면 $g$는 $0$에서만 $0$이므로 $0$에서 값을 고립시킵니다. 그 국소 차수는 $2$입니다. $g$는 $(\mathbb{B}^2, \mathbb{S}^1)$을 자신으로 보내고 $\mathbb{S}^1$로 제한한 것이 위의 $q$이므로, [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (3)의 (i)에 의해 $g_*\omega_2 = 2\omega_2$입니다. $\tau_0$은 $\omega_2$의 상이므로 $\deg(g, 0) = 2$입니다. $0$의 아무리 작은 열린 근방에서도 $g$는 단사가 아니므로 (5)와 어긋나지 않습니다.
:::

:::counterexample[역상이 유한하지 않으면 식을 쓸 수 없다]
$\mathbb{S}^1$의 상수함수에서 $y$를 그 값으로 잡으면 역상이 $\mathbb{S}^1$ 전체이고, 어느 점에서도 값을 고립시키지 않으므로 국소 차수가 정의되지 않습니다. 사상도는 $0$입니다. 같은 함수에서 $y$를 다른 점으로 잡으면 역상이 공집합이라 (2)가 $0$을 줍니다. 역상이 유한집합인지는 $y$를 어떻게 잡는지에 달려 있습니다.
:::

## 확인 질문

:::check[차원이 1일 때]
열린구간 $(-1, 1)$을 $\mathbb{R}^1$의 열린집합으로 보고 $f(x) = x^2$이라 합시다. $\deg(f, 0)$은 얼마입니까?

---

$0$입니다. $f$는 $0$에서만 $0$이므로 값을 고립시킵니다. $\delta_1 : H_1(\mathbb{R}^1, \mathbb{R}^1 - \{0\}) \to \tilde{H}_0(\mathbb{R}^1 - \{0\})$은 동형사상이고, $\tau_0$의 대표로 $-\frac12$에서 $\frac12$로 가는 $1$-단체를 잡으면 $f$로 옮긴 것의 경계는 $[\tfrac14] - [\tfrac14] = 0$입니다.
:::

:::check[위상동형이 아닌데 국소 차수가 1일 수 있는가?]
$a$에서의 국소 차수가 $1$이면 $f$는 $a$ 근처에서 단사입니까?

---

아닙니다. $\mathbb{R}^1$에서 $0$의 왼쪽에는 음수, 오른쪽에는 양수를 값으로 갖지만 오른쪽에서 오르내리는 함수, 예컨대 $x \le 0$에서 $f(x) = x$이고 $x > 0$에서 $f(x) = x(2 + \sin(1/x))$인 함수는 연속이고 국소 차수가 $1$입니다. $f$에서 항등함수로 가는 선분이 $x \ne 0$에서 $0$을 지나지 않으므로 (4)를 쓰면 됩니다. 그러나 $0$의 어떤 근방에서도 단사가 아닙니다.
:::
