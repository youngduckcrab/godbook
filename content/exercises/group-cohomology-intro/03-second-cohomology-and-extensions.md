---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[원소가 6개인 순환군의 단면과 인자계]
$j([a]) = [3a]$, $\pi([i]) = [i]$로 정한 $j : \mathbb{Z}_2 \to \mathbb{Z}_6$과 $\pi : \mathbb{Z}_6 \to \mathbb{Z}_3$은 $\mathbb{Z}_3$의 $\mathbb{Z}_2$에 의한 확대를 준다. 세 군을 모두 덧셈 표기로 쓴다. $0 \le i \le 2$인 정수 $i$에서 $s([i]) = [i]$로 정한 단면 $s : \mathbb{Z}_3 \to \mathbb{Z}_6$을 생각하자.

1. $s$의 인자계 $f_s$의 값을 모두 구하여라.
2. $f_s + d^1h = 0$인 함수 $h : \mathbb{Z}_3 \to \mathbb{Z}_2$를 모두 구하고, 그 $h$로 $s$를 바꾸어 이 확대의 갈라짐을 적어라.
:::

:::solution
$\mathbb{Z}_6$이 아벨군이므로 $\mathbb{Z}_3$은 $\mathbb{Z}_2$에 자명하게 작용한다([[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 (2)).

1. [[factor-set-of-an-extension|확대의 인자계]]의 (1)에 의해 $s(x) + s(y) = j(f_s(x, y)) + s(x + y)$이다. $0 \le i, k \le 2$일 때 $i + k \le 2$이면 $s([i]) + s([k]) = s([i + k])$이므로 값은 $[0]$이다. $i + k \ge 3$이면 $s([i + k]) = [i + k - 3]$이므로 두 쪽의 차이는 $[3] = j([1])$이고 값은 $[1]$이다. 따라서
   $$
   \begin{aligned}
   &f_s([1], [2]) = f_s([2], [1]) \\
   &\quad = f_s([2], [2]) = [1]
   \end{aligned}
   $$
   이고 나머지 여섯 값은 $[0]$이다.

2. $\mathbb{Z}_2$에서는 부호가 상관없으므로 조건은 모든 $x$, $y$에서 $h(x) + h(y) + h(x + y) = f_s(x, y)$라는 것이다. $x = y = [0]$이면 $h([0]) = [0]$이다. $x = y = [1]$이면 $h([2]) = f_s([1], [1]) = [0]$이다. $x = [1]$, $y = [2]$이면 $h([1]) + h([2]) + h([0]) = [1]$이므로 $h([1]) = [1]$이다. 그러므로 $h$는 많아야 하나이다. 이 $h$는 남은 경우도 만족한다. $x = y = [2]$이면 $h([1]) = [1] = f_s([2], [2])$이고, $x$나 $y$가 $[0]$이면 양쪽이 $[0]$이며, $x = [2]$, $y = [1]$은 대칭이다.

   확대의 인자계의 (3)에 의해 $s'(x) = j(h(x)) + s(x)$의 인자계는 $f_s + d^1h = 0$이고, (5)의 (i)에 의해 $s'$은 갈라짐이다. 값은 $s'([0]) = [0]$, $s'([1]) = [3] + [1] = [4]$, $s'([2]) = [2]$이다. 곧 $s'([i]) = [4i]$이다.
:::

:::exercise[핵이 ℤ₈이고 몫의 원소가 2개인 확대]
$Q = \{e, \sigma\}$이고 $A = \mathbb{Z}_8$이라 하자. $r$이 $1$, $3$, $5$, $7$ 가운데 하나이면 $r^2 \equiv 1 \pmod 8$이므로 $\sigma a = r \cdot a$로 $A$는 $Q$-가군이 된다.

1. $r$마다 $A$에 의한 $Q$의 확대가 동치까지 몇 개인지 구하여라.
2. 1의 확대 $(E, j, \pi)$마다 $\pi(t) = \sigma$이고 $t^2 = e$인 $t \in E$가 몇 개인지 구하여라.
:::

:::solution
$Q$는 유한 순환군이므로 [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]를 $n = 2$로 쓴다. $\operatorname{Nm}_Q(a) = (1 + r) \cdot a$이고 $A^Q = \{a : (r - 1) \cdot a = 0\}$이다. 그 항목의 (4)와 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (5)에 의해 확대는 $|A^Q/\operatorname{Nm}_Q(A)|$개이다. $t_0 \in E$가 $\pi(t_0) = \sigma$, $t_0^2 = j(c)$를 만족하면, (3)에 의해 $\sigma$의 원상은 $j(a)t_0$이고 $(j(a)t_0)^2 = j(c + (1 + r) \cdot a)$이다. 따라서 2의 개수는
$$
(1 + r) \cdot a = -c
$$
인 $a \in A$의 개수이다. 계산하면 다음과 같다.

- $r = 1$: $A^Q = A$이고 $\operatorname{Nm}_Q(A) = \{[0], [2], [4], [6]\}$이므로 확대는 $2$개이다. $c = [0]$이면 $2 \cdot a = [0]$인 $a$는 $[0]$, $[4]$의 $2$개이다. $c = [1]$이면 $2 \cdot a = [-1]$인 $a$는 없으므로 $0$개이다.
- $r = 3$: $2 \cdot a = [0]$에서 $A^Q = \{[0], [4]\}$이고, $4 \cdot a$ 꼴의 원소가 $\operatorname{Nm}_Q(A) = \{[0], [4]\}$이므로 확대는 $1$개이다. $c = [0]$으로 잡으면 $4 \cdot a = [0]$인 $a$는 $[0]$, $[2]$, $[4]$, $[6]$의 $4$개이다.
- $r = 5$: $4 \cdot a = [0]$에서 $A^Q = \{[0], [2], [4], [6]\}$이고, $6 \cdot a$ 꼴의 원소도 이 넷이므로 확대는 $1$개이다. $c = [0]$으로 잡으면 $6 \cdot a = [0]$인 $a$는 $[0]$, $[4]$의 $2$개이다.
- $r = 7$: $6 \cdot a = [0]$에서 $A^Q = \{[0], [4]\}$이고 $8 \cdot a = [0]$이므로 $\operatorname{Nm}_Q(A) = \{[0]\}$이다. 확대는 $2$개이다. $c = [0]$이면 모든 $a$가 되므로 $8$개이고, $c = [4]$이면 $0$개이다.

$r = 1$과 $r = 7$에서 개수가 $0$인 확대는 갈라지지 않고, 나머지 네 확대는 갈라진다. 실제로 갈라짐 $s$는 $s(\sigma) = t$로 정해지고, $\pi(t) = \sigma$, $t^2 = e$인 $t$마다 갈라짐이 하나씩 있다.
:::

:::exercise[작은 핵으로 줄이기]
$Q$가 유한군이고 $A$가 $Q$-가군이며 $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대라 하자. $A$의 $Q$-부분가군 $B$에 대하여 포함 함수를 $u_B : B \to A$로 쓴다.

1. $H$가 $\pi(H) = Q$인 $E$의 부분군이고 $B = \{a \in A : j(a) \in H\}$이면, $B$는 $A$의 $Q$-부분가군이고 $[E]$가 $(u_B)_* : H^2(Q, B) \to H^2(Q, A)$의 상에 속함을 보여라.
2. 거꾸로 $B$가 $A$의 $Q$-부분가군이고 $[E]$가 $(u_B)_*$의 상에 속하면, $\pi(H) = Q$이고 $B = \{a \in A : j(a) \in H\}$인 $E$의 부분군 $H$가 있음을 보여라.
3. $A$가 유한집합이고 $|A| = kl$, $\gcd(k, l) = 1$, $\gcd(l, |Q|) = 1$인 자연수 $k$, $l$이 있다고 하자. $\pi(H) = Q$이고 $\{a \in A : j(a) \in H\} = \{a \in A : k \cdot a = 0\}$인 $E$의 부분군 $H$가 있음을 보여라.
:::

:::solution
$Q$가 유한군이므로 아래에 나오는 $Q$의 확대는 모두 단면을 갖는다.

1. $B$는 $j$에 의한 부분군의 역상이므로 $A$의 부분군이다. $q \in Q$, $b \in B$라 하자. $\pi(h) = q$인 $h \in H$가 있고, [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 (1)에 의해 $j(qb) = h\,j(b)\,h^{-1} \in H$이므로 $qb \in B$이다. 따라서 $B$는 $Q$-부분가군이다.

   $j$와 $\pi$를 제한한 $j_H : B \to H$와 $\pi_H : H \to Q$를 생각하자. $j_H$는 단사이고 $\pi_H$는 전사이며, $h \in H$가 $\pi(h) = e$이면 $h = j(a)$인 $a \in A$가 있고 $a \in B$이다. 따라서 $(H, j_H, \pi_H)$는 $Q$의 $B$에 의한 확대이고, 위의 등식에 의해 정하는 작용은 $B$의 작용이다. 포함 함수 $\theta : H \to E$는 $\theta \circ j_H = j \circ u_B$, $\pi \circ \theta = \pi_H$를 만족하므로, [[operations-on-extension-classes|당긴 확대, 민 확대, 바에르 합]]의 (1)을 $\varphi = i_Q$로 쓰면 $(u_B)_*[H] = [E]$이다.

2. $[E] = (u_B)_*(\eta)$인 $\eta \in H^2(Q, B)$를 잡자. [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (2)에 의해 류가 $\eta$인 $Q$의 $B$에 의한 확대 $(F, j_F, \pi_F)$가 있다. 당긴 확대, 민 확대, 바에르 합의 (1)에 의해 $\theta \circ j_F = j \circ u_B$, $\pi \circ \theta = \pi_F$인 준동형 $\theta : F \to E$가 있다. $H = \theta(F)$로 두면 $\pi(H) = \pi_F(F) = Q$이다.

   $b \in B$이면 $j(b) = \theta(j_F(b)) \in H$이다. 거꾸로 $j(a) = \theta(x)$인 $x \in F$가 있으면 $\pi_F(x) = \pi(j(a)) = e$이므로 $x = j_F(b)$인 $b \in B$가 있고, $j(a) = \theta(j_F(b)) = j(b)$이므로 $a = b \in B$이다.

3. $B = \{a : k \cdot a = 0\}$, $C = \{a : l \cdot a = 0\}$으로 두자. 둘 다 $A$의 $Q$-부분가군이다. 2에 의해 $(u_B)_*$가 전사임을 보이면 된다. $xk + yl = 1$인 정수 $x$, $y$를 잡자([[bezout-identity|베주 항등식]]). 모든 $a \in A$에서 $(kl) \cdot a = 0$이므로 $w_1(a) = (yl) \cdot a$와 $w_2(a) = (xk) \cdot a$는 $Q$-준동형 $w_1 : A \to B$, $w_2 : A \to C$이다. $\xi \in H^2(Q, A)$이면 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (2)와 (3)에 의해
   $$
   \begin{aligned}
   \xi &= (yl) \cdot \xi + (xk) \cdot \xi \\
   &= (u_B)_*\bigl((w_1)_*\xi\bigr) \\
   &\quad + (u_C)_*\bigl((w_2)_*\xi\bigr)
   \end{aligned}
   $$
   이다. $\gcd(l, |Q|) = 1$이므로 $x'l + y'|Q| = 1$인 정수 $x'$, $y'$이 있고, $C$에서는 $l$배가 $0$이므로 $|Q|$배와 $y'$배가 서로 역함수이다. [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)에 의해 $H^2(Q, C) = \{0\}$이고 뒤의 항은 $0$이다. 따라서 $\xi = (u_B)_*((w_1)_*\xi)$이다.
:::

:::exercise[정수를 핵으로 하는 유한 순환군의 확대]
$Q$가 $\sigma$가 생성하는 원소가 $n \ge 1$개인 순환군이고, $\mathbb{Z}$를 자명한 $Q$-가군으로 보자. 정수 $k$에 대하여 $\pi(t) = \sigma$, $t^n = j(k)$인 원소 $t$가 있는 $Q$의 $\mathbb{Z}$에 의한 확대를 $(E_k, j, \pi)$라 하자.

1. $E_k$가 무한 순환군인 것은 정확히 $\gcd(k, n) = 1$일 때임을 보여라.
2. $Q$의 $\mathbb{Z}$에 의한 중심 확대는 동치까지 몇 개이고, 그 가운데 가운데 군이 무한 순환군인 것은 몇 개인가?
3. $n \ge 3$이면 가운데 군이 동형이면서 동치가 아닌 두 중심 확대가 있음을 보여라.
:::

:::solution
$n \ge 1$이므로 $k = 0$이어도 $\gcd(k, n)$이 정해진다. $x = j(1)$로 두면 $j(m) = x^m$이다. [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 (2)와 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 (4)의 (ii)에 의해 $E_k$의 원소는 $x^mt^i$ 꼴이다. $\mathbb{Z}$가 자명한 가군이므로 $xt = tx$이고 $E_k$는 아벨군이다. $t^n = x^k$이다.

1. $\gcd(k, n) = 1$이라 하자. [[bezout-identity|베주 항등식]]에 의해 $ak + bn = 1$인 정수 $a$, $b$가 있다. $w = t^ax^b$로 두면
   $$
   \begin{aligned}
   w^n &= t^{an}x^{bn} = x^{ak + bn} = x, \\
   w^k &= t^{ak}x^{bk} = t^{ak + bn} = t
   \end{aligned}
   $$
   이다. $x$와 $t$가 $\langle w \rangle$에 속하므로 $E_k = \langle w \rangle$이다. $j$가 단사이므로 $E_k$는 무한군이다.

   $d = \gcd(k, n) > 1$이라 하자. [[order-of-a-power|거듭제곱의 위수]]의 (2)에 의해 $k = dk'$, $n = dn'$인 정수 $k'$과 자연수 $n'$이 있다. $y = t^{n'}x^{-k'}$으로 두면 $y^d = t^nx^{-k} = e$이다. $1 \le n' < n$이므로 $\pi(y) = \sigma^{n'} \ne e$이고 $y \ne e$이다. 곧 $E_k$에는 위수가 유한하고 $e$가 아닌 원소가 있다. 무한 순환군의 생성원은 위수가 무한하므로 [[order-of-a-power|거듭제곱의 위수]]의 (7)에 의해 무한 순환군에는 그런 원소가 없다. 따라서 $E_k$는 무한 순환군이 아니다.

2. 유한 순환군의 확대의 (6)에 의해 $H^2(Q, \mathbb{Z}) \cong \mathbb{Z}/n\mathbb{Z}$이고, (4)와 (5)에 의해 중심 확대는 동치까지 $k = 0, 1, \dots, n - 1$에 대한 $E_k$의 $n$개이다. 1에 의해 가운데 군이 무한 순환군인 것은 이 가운데 $\gcd(k, n) = 1$인 것이고, [[generators-of-zn|ℤ_n의 생성원]]의 (2)와 (3)에 의해 그런 $k$는 $\varphi(n)$개이다. ($n = 1$이면 $k = 0$ 하나이고 $\varphi(1) = 1$이다.)

3. $\gcd(1, n) = \gcd(-1, n) = 1$이므로 1에 의해 $E_1$과 $E_{-1}$은 둘 다 무한 순환군이고 서로 동형이다. 두 확대가 동치인 것은 유한 순환군의 확대의 (5)에 의해 정확히 $1 - (-1) = 2 \in n\mathbb{Z}$일 때인데, $n \ge 3$이면 그렇지 않다.
:::

:::exercise[세 부분군으로 제한해서 알아보기]
$Q$가 원소가 $4$개이고 모든 원소의 제곱이 $e$인 군, $A = \mathbb{Z}_2$가 자명한 $Q$-가군이고, $q_1, q_2, q_3$이 $Q$의 $e$가 아닌 세 원소라 하자. $Q_i = \{e, q_i\}$로 두고 포함 함수를 $\kappa_i : Q_i \to Q$로 쓴다. $(E, j, \pi)$가 $Q$의 $A$에 의한 확대라 하자.

1. $\kappa_i^*[E] = 0$인 것은 정확히 $\pi(x) = q_i$인 모든 $x \in E$에서 $x^2 = e$일 때임을 보여라.
2. $\kappa_1^*[E] = \kappa_2^*[E] = \kappa_3^*[E] = 0$이면 $[E] = 0$임을 보여라. 따라서 $|H^2(Q, A)| \le 8$이다.
3. $(E, j, \pi)$의 가운데 군이 $Q_8$, $D_4$이고 $j(A)$가 그 중심일 때, $\kappa_i^*[E] \ne 0$인 $i$의 개수를 각각 구하여라.
4. 3의 두 확대의 바에르 합의 가운데 군은 아벨군임을 보이고, $\mathbb{Z}_2 \times \mathbb{Z}_4$와 동형임을 보여라.
:::

:::solution
1. [[operations-on-extension-classes|당긴 확대, 민 확대, 바에르 합]]의 (3)에 의해 $\kappa_i^*[E]$는 $Q_i$의 $A$에 의한 확대 $\pi^{-1}(Q_i)$의 류이다. $\pi(x) = q_i$인 $x$에 대하여 $x^2 = j(c)$이면, [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 (4)와 (6)에 의해 이 류가 $0$인 것은 정확히 $c \in 2A = \{[0]\}$일 때, 곧 $x^2 = e$일 때이다. 같은 항목의 (3)에 의해 $q_i$의 다른 원상 $j(a)x$의 제곱은 $j(c + 2 \cdot a) = j(c)$로 $x^2$과 같으므로, 한 원상에서 성립하는 것과 모든 원상에서 성립하는 것은 같다.

2. $\pi(x) = e$이면 $x \in j(A)$이므로 $x^2 = e$이다. 1과 가정에 의해 $E$의 모든 원소의 제곱이 $e$이고, 따라서 $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$이므로 $E$는 아벨군이다. $Q$의 원소는 $q_1^kq_2^l$($k, l \in \{0, 1\}$)로 한 가지씩 적힌다. $\pi(x_1) = q_1$, $\pi(x_2) = q_2$인 $x_1$, $x_2$를 잡고 $s(q_1^kq_2^l) = x_1^kx_2^l$로 두면, $x_1$과 $x_2$가 교환되고 제곱이 $e$이므로 $s$는 준동형이고 $\pi \circ s = i_Q$이다. 확대가 갈라지므로 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (3)에 의해 $[E] = 0$이다.

   $\xi$를 $(\kappa_1^*\xi, \kappa_2^*\xi, \kappa_3^*\xi)$로 보내는 준동형은 핵이 $\{0\}$이므로 단사이다. 유한 순환군의 확대의 (6)에 의해 $H^2(Q_i, A)$는 원소가 $2$개씩이므로 $|H^2(Q, A)| \le 2^3 = 8$이다.

3. $Q_8$에서 중심 $\{e, a^2\}$에 속하지 않는 원소의 제곱은 모두 $a^2 \ne e$이다([[quaternion-group|사원수군]]의 (4)와 (5)). 따라서 1에 의해 개수는 $3$이다.

   $D_4$의 중심은 $\{e, r^2\}$이고([[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)), 중심에 속하지 않는 원소는 $r$, $r^3$과 반사 넷이다. $r$과 $r^3$은 한 잉여류를 이루고 제곱은 $r^2 \ne e$이다. 반사의 제곱은 $e$이다. 따라서 개수는 $1$이다.

4. $Q_8$과 $D_4$의 확대를 $E_1$, $E_2$, 그 바에르 합을 $E_3$이라 하자. 2에서처럼 모든 원소의 제곱이 $e$인 $Q$는 아벨군이다. 두 확대는 중심 확대이고 $c_{E_1}$, $c_{E_2}$를 [[commutator-pairing-of-a-central-extension|중심 확대의 교환자 쌍]]이라 하자. $E_1$이 아벨군이 아니므로 $c_{E_1} \ne 0$이다. 그 항목의 (2)에 의해 $c_{E_1}(q, q) = [0]$이고 $c_{E_1}(e, q) = c_{E_1}(q, e) = [0]$이다. $q \ne q'$이 $e$가 아니면 나머지 하나는 $qq'$이고 $c_{E_1}(q, qq') = c_{E_1}(q, q')$이며, $\mathbb{Z}_2$에서는 $c_{E_1}(q, q') = c_{E_1}(q', q)$이다. 따라서 $e$가 아닌 서로 다른 두 원소에서의 값은 모두 같고, $c_{E_1} \ne 0$이므로 그 값은 $[1]$이다. $E_2$에서도 똑같으므로 $c_{E_1} = c_{E_2}$이다. 같은 항목의 (6)의 (iii)에 의해 $c_{E_3} = c_{E_1} + c_{E_2} = 0$이고, (4)에 의해 $E_3$은 아벨군이다.

   당긴 확대, 민 확대, 바에르 합의 (5)에 의해 $[E_3] = [E_1] + [E_2]$이다. 3에 의해 $\kappa_i^*[E_1]$은 세 $i$에서 모두 $0$이 아니고 $\kappa_i^*[E_2]$는 한 $i$에서만 $0$이 아니다. $H^2(Q_i, A)$의 원소가 $2$개이므로 $\kappa_i^*[E_3]$은 두 $i$에서 $0$이 아니고 한 $i$에서 $0$이다. 1에 의해 $E_3$에는 제곱이 $e$가 아닌 원소가 있다. 모든 $x \in E_3$에서 $\pi(x^2) = e$이므로 $x^2 \in j(A)$이고 $x^4 = e$이다. 따라서 $E_3$은 원소가 $8$개인 아벨군이고, 위수가 $8$인 원소가 없으며, 위수가 $4$인 원소가 있다. [[groups-of-small-order|위수가 작은 군의 분류]]의 (4)와 표에 의해 원소가 $8$개인 아벨군은 $\mathbb{Z}_8$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ 가운데 하나와 동형이고, 첫째에는 위수가 $8$인 원소가 있으며 셋째에서는 모든 원소의 제곱이 항등원이므로 $E_3 \cong \mathbb{Z}_2 \times \mathbb{Z}_4$이다.
:::

:::exercise[중심의 원소로 여부분군 찾기]
$Q$가 군이고 $A$가 $Q$-가군이며, $z \in Z(Q)$이고 $a$를 $za - a$로 보내는 함수 $A \to A$가 전단사라 하자. $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대라 하자. $Q$와 $A$는 무한집합이어도 되고, 확대에 단면이 있다고 가정하지 않는다.

1. $\pi(t) = z$인 $t \in E$를 하나 잡자. 중심화 부분군 $C_E(t)$가 $E$에서 $j(A)$의 여부분군임을 보여라.
2. $H^2(Q, A) = \{0\}$임을 보여라.
3. $N = \langle r^3 \rangle$이라 하자. $1 \to N \to D_9 \to D_9/N \to 1$에서 $t = s$로 두면 $a$를 $\pi(t)a - a$로 보내는 함수가 $N$의 전단사이지만 이 확대는 갈라지지 않음을 보여라. 1의 가정 가운데 무엇이 성립하지 않는가?
:::

:::solution
1. $w(a) = za - a$로 두자. [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 (1)에 의해 $t\,j(a)\,t^{-1} = j(za)$이다.

   $j(a) \in C_E(t)$이면 $j(za) = j(a)$이므로 $w(a) = 0$이고, $w$가 단사이므로 $a = 0$이다. 따라서 $j(A) \cap C_E(t) = \{e\}$이다.

   $x \in E$라 하자. $z$가 $Q$의 중심에 속하므로 $\pi(txt^{-1}x^{-1}) = e$이고, $txt^{-1} = j(b)x$인 $b \in A$가 있다. $w$가 전사이므로 $w(a) = -b$인 $a \in A$가 있고
   $$
   \begin{aligned}
   &t\,(j(a)x)\,t^{-1} \\
   &\quad = j(za)\,j(b)\,x \\
   &\quad = j(za + b)\,x = j(a)x
   \end{aligned}
   $$
   이다. 곧 $j(a)x \in C_E(t)$이고 $x = j(-a)\,(j(a)x) \in j(A)\,C_E(t)$이다. 그러므로 $C_E(t)$는 $j(A)$의 여부분군이다.

2. 1과 [[split-extension|군의 짧은 완전열과 갈라짐]]의 (2)에 의해 $Q$의 $Q$-가군 $A$에 의한 확대는 모두 갈라진다. 특히 단면을 갖는 확대가 모두 갈라지므로 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (4)에 의해 $H^2(Q, A) = \{0\}$이다.

3. [[dihedral-group|이면체군]]의 (5)에 의해 $\operatorname{ord}(r^3) = 3$이고 $sr^3s^{-1} = r^{-3}$이므로 $|N| = 3$이고 $N$은 정규부분군이다. $N$을 덧셈 표기로 쓰면 $\pi(s)a = -a$이고 $\pi(s)a - a = -2 \cdot a = a$이므로 이 함수는 $N$의 항등함수이다.

   갈라짐 $\lambda : D_9/N \to D_9$가 있다고 하자. $D_9/N$에서 $rN$의 위수는 $3$이고 $\lambda$는 단사인 준동형이므로 $\lambda(rN)$의 위수는 $3$이다. 반사의 위수는 $2$이므로 $\lambda(rN) = r^k$ 꼴이고, $r^{3k} = e$에서 $9 \mid 3k$, 곧 $3 \mid k$이다. 따라서 $\lambda(rN) \in N$이고 $rN = \pi(\lambda(rN)) = N$인데, $r \notin N$이므로 모순이다. 그러므로 이 확대는 갈라지지 않는다.

   성립하지 않는 가정은 $z = \pi(s)$가 중심의 원소라는 것이다. 실제로 $srs^{-1} = r^{-1}$이고 $r^2 \notin N$이므로 $sN$과 $rN$은 교환되지 않는다.
:::

:::exercise[교환자 쌍의 절반으로 나누기]
$Q$가 아벨군이고 $A$가 자명한 $Q$-가군이며, $a$를 $2 \cdot a$로 보내는 함수 $\mu : A \to A$가 전단사라 하자. $\beta : Q \times Q \to A$가 변수마다 준동형이고 모든 $q \in Q$에서 $\beta(q, q) = 0$이면 $\beta$를 이 문제에서 교대 쌍이라 부르자.

1. 교대 쌍 $\beta$는 $Z^2(Q, A)$의 원소이고, 모든 $q$, $r$에서 $\beta(r, q) = -\beta(q, r)$임을 보여라.
2. $(E, j, \pi)$가 $Q$의 $A$에 의한 중심 확대이고 단면을 갖는다고 하자. $\beta_E = \mu^{-1} \circ c_E$가 교대 쌍이고, $[E] - [\beta_E]$가 가운데 군이 아벨군인 중심 확대의 류임을 보여라.
3. $H^2(Q, A)$의 원소 $\xi$마다 $\xi = \xi_0 + [\beta]$이고 $\xi_0$이 가운데 군이 아벨군인 중심 확대의 류이며 $\beta$가 교대 쌍인 $(\xi_0, \beta)$가 정확히 하나 있음을 보여라.
:::

:::solution
$\xi = [f] \in H^2(Q, A)$에 대하여 $(q, r)$을 $f(q, r) - f(r, q)$로 보내는 함수를 $\Lambda(\xi)$로 쓰자. [[commutator-pairing-of-a-central-extension|중심 확대의 교환자 쌍]]의 (6)의 (ii)에 의해 $\Lambda$는 $\xi$만으로 정해지고 준동형이며, 단면을 갖는 중심 확대에서 $\Lambda([E]) = c_E$이다. 또 (4)에 의해 단면을 갖는 중심 확대의 가운데 군이 아벨군인 것은 정확히 $\Lambda([E]) = 0$일 때이다.

1. 작용이 자명하고 $\beta$가 변수마다 준동형이므로
   $$
   \begin{aligned}
   &\beta(h, k) + \beta(g, hk) \\
   &\quad = \beta(h, k) + \beta(g, h) \\
   &\qquad + \beta(g, k) \\
   &\quad = \beta(gh, k) + \beta(g, h)
   \end{aligned}
   $$
   이다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (2)에 의해 $\beta \in Z^2(Q, A)$이다. 또
   $$
   \begin{aligned}
   0 &= \beta(qr, qr) \\
   &= \beta(q, q) + \beta(q, r) \\
   &\quad + \beta(r, q) + \beta(r, r) \\
   &= \beta(q, r) + \beta(r, q)
   \end{aligned}
   $$
   이다.

2. 중심 확대의 교환자 쌍의 (2)에 의해 $c_E$는 교대 쌍이고, $\mu^{-1}$이 준동형이므로 $\beta_E$도 교대 쌍이다. 1에 의해 $\Lambda([\beta_E])(q, r) = 2 \cdot \beta_E(q, r) = c_E(q, r)$이다. 따라서 $\Lambda([E] - [\beta_E]) = c_E - c_E = 0$이다. [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (2)에 의해 류가 $[E] - [\beta_E]$이고 단면을 갖는 $Q$의 $Q$-가군 $A$에 의한 확대가 있다. $A$가 자명한 가군이므로 이것은 중심 확대이고, 그 가운데 군은 아벨군이다.

3. $\xi$를 류로 갖고 단면을 갖는 중심 확대 $(E, j, \pi)$를 잡고 2를 쓰면 $(\xi - [\beta_E], \beta_E)$가 조건을 만족한다.

   $(\xi_0, \beta)$가 조건을 만족한다고 하자. 가운데 군이 아벨군인 중심 확대의 류는 그 확대의 단면으로 정해지므로 $\Lambda(\xi_0) = 0$이다. 1에 의해 모든 $q$, $r$에서
   $$
   \begin{aligned}
   \Lambda(\xi)(q, r) &= \Lambda([\beta])(q, r) \\
   &= 2 \cdot \beta(q, r)
   \end{aligned}
   $$
   이다. $\mu$가 단사이므로 $\beta$는 $\xi$로 정해지고, $\xi_0 = \xi - [\beta]$도 정해진다.
:::
