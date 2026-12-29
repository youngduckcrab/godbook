---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[부호를 두 개씩 바꾸는 군의 궤도]
$\mathbb{R}^4$에서 $\Phi = \Phi(\mathrm{D}_4) = \{\pm e_i \pm e_j : 1 \le i < j \le 4\}$의 단순계 $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2 - e_3$, $\alpha_3 = e_3 - e_4$, $\alpha_4 = e_3 + e_4$를 고르고 $W = W(\Phi)$라 하자. $y = (-1, 3, 0, -3)$, $z = (-1, 2, 2, 1)$, $z' = (1, 2, 2, 1)$이라 하자.

1. 닫힌 방 $\overline{C}_\Delta$를 좌표의 부등식으로 적어라.
2. $y$, $z$, $z'$의 궤도가 닫힌 방과 만나는 점을 각각 구하고, 세 궤도의 점의 개수를 구하라.
3. $z$와 $z'$은 같은 궤도에 있는가?
:::

:::solution
[[classical-root-systems|고전형 근계]]의 (1)에 의해 $\Phi$는 $\mathbb{R}^4$ 안의 근계이고 $\alpha_1, \dots, \alpha_4$는 밑이므로, [[reflection-root-system|반사 근계]]의 (2)와 [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (4)에 의해 $\Phi$는 반사 근계이고 $\{\alpha_1, \dots, \alpha_4\}$는 단순계이다. 고전형 근계의 (4)의 (iii)에 의해 $W$는 좌표의 자리를 바꾸고 부호를 짝수 개 바꾸는 사상 전체이고 $|W| = 2^3 \cdot 4! = 192$이다.

**1.** $\langle x, \alpha_i \rangle \ge 0$을 $i = 1, 2, 3, 4$에서 적으면 $x_1 \ge x_2$, $x_2 \ge x_3$, $x_3 \ge x_4$, $x_3 \ge -x_4$이다. 뒤의 둘은 $x_3 \ge |x_4|$와 같다. 따라서
$$
\overline{C}_\Delta = \{x : x_1 \ge x_2 \ge x_3 \ge |x_4|\}
$$
이다.

**2.** [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]의 (2)에 의해 궤도마다 닫힌 방의 점은 하나뿐이므로, $W$의 원소로 옮겨 1의 부등식을 만족하는 점을 하나 찾으면 된다.

- $y = (-1, 3, 0, -3)$: 첫째와 넷째 좌표의 부호를 바꾸면 $(1, 3, 0, 3)$이고, 자리를 바꾸면 $(3, 3, 1, 0)$이다. $3 \ge 3 \ge 1 \ge 0$이다.
- $z = (-1, 2, 2, 1)$: 첫째와 넷째 좌표의 부호를 바꾸면 $(1, 2, 2, -1)$이고, 자리를 바꾸면 $(2, 2, 1, -1)$이다. $2 \ge 2 \ge 1 \ge |-1|$이다.
- $z' = (1, 2, 2, 1)$: 자리를 바꾸면 $(2, 2, 1, 1)$이다.

닫힌 방의 점 $x$의 안정자는 닫힌 방과 안정자의 (3)에 의해 $W_{I(x)}$이다.

- $(3, 3, 1, 0)$과 $\alpha_1, \dots, \alpha_4$의 내적은 $0, 2, 1, 1$이므로 $I = \{1\}$이고 $W_I = \{1, s_1\}$이다.
- $(2, 2, 1, -1)$과의 내적은 $0, 1, 2, 0$이므로 $I = \{1, 4\}$이다. $\alpha_1 \perp \alpha_4$이므로 [[angles-between-simple-roots|두 단순근 사이의 각]]의 (2)에 의해 $s_1s_4$의 위수는 $2$이고, [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (3)의 (ii)에 의해 $|W_I| = 4$이다.
- $(2, 2, 1, 1)$과의 내적은 $0, 1, 0, 2$이므로 $I = \{1, 3\}$이고, $\alpha_1 \perp \alpha_3$이므로 같은 이유로 $|W_I| = 4$이다.

[[orbit-lengths|궤도의 점과 길이]]의 (1)에 의해 궤도의 점은 $|W|/|W_I|$개이다. 따라서 $y$의 궤도는 $96$개, $z$와 $z'$의 궤도는 $48$개씩이다.

**3.** 같은 궤도에 있지 않다. 두 궤도가 닫힌 방과 만나는 점은 $(2, 2, 1, -1)$과 $(2, 2, 1, 1)$로 서로 다르고, 닫힌 방과 안정자의 (2)에 의해 한 궤도에는 닫힌 방의 점이 하나뿐이기 때문이다. $0$인 좌표가 없으면 음수인 좌표의 개수의 홀짝이 $W$의 작용으로 바뀌지 않는다는 것과 맞는다.
:::

:::exercise[궤도의 점의 평균]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계이고 $W = W(\Phi)$라 하자. $x \in E$이고 $O = \{w(x) : w \in W\}$는 $x$의 궤도이다. $F$를, 모든 $\alpha \in \Phi$와 직교하는 $v \in E$ 전체의 부분공간이라 하자.

1. $O$의 점의 평균 $\dfrac{1}{|O|}\displaystyle\sum_{z \in O} z$는 $x$의 $F$로의 직교사영임을 보여라.
2. $\operatorname{span} \Phi = E$이고 $x \ne 0$이면 $\langle x, w(x) \rangle < 0$인 $w \in W$가 있음을 보여라.
3. $\Phi = \{e_i - e_j : i \ne j\} \subseteq \mathbb{R}^3$이고 $x = (3, 2, 1)$일 때 1의 평균을 구하고, 2의 결론이 틀림을 확인하라.
:::

:::solution
**1.** $c = \sum_{z \in O} z$라 하자. $w \in W$이면 $w$는 $O$의 점을 $O$의 점으로 보내는 전단사이고 선형이므로 $w(c) = c$이다. 특히 모든 $\alpha \in \Phi$에서 $s_\alpha(c) = c$이므로 [[root-system|근계]]의 (1)의 (ii)에 의해 $c \perp \alpha$이다. 따라서 $c \in F$이고, 평균 $c' = \tfrac{1}{|O|}c$도 $F$에 속한다.

$f \in F$라 하자. [[finite-reflection-group|유한 반사군]]의 (1)에 의해 모든 $w \in W$에서 $w(f) = f$이고 $w$는 직교사상이므로
$$
\langle w(x), f \rangle = \langle w(x), w(f) \rangle = \langle x, f \rangle
$$
이다. $O$의 모든 점에 대하여 더하면 $\langle c, f \rangle = |O| \langle x, f \rangle$, 곧 $\langle x - c', f \rangle = 0$이다. 그러므로 $c' \in F$이고 $x - c' \in F^\perp$이며, [[orthogonal-complement|직교 여공간]]의 (2)에 의해 $c'$은 $x$의 $F$로의 직교사영이다.

**2.** $\operatorname{span} \Phi = E$이면 $F$의 원소는 $E$의 모든 원소와, 특히 자기 자신과 직교하므로 $F = \{0\}$이다. 1에 의해 $\sum_{z \in O} z = 0$이고, $x$와 내적하면
$$
\sum_{z \in O} \langle x, z \rangle = 0
$$
이다. $x \in O$이고 그 항 $\langle x, x \rangle$는 양수이므로 음수인 항 $\langle x, z \rangle$가 있다. $z = w(x)$인 $w \in W$를 잡으면 된다.

**3.** $s_{e_i - e_j}(v) = v - (v_i - v_j)(e_i - e_j)$는 $v$의 $i$번째와 $j$번째 좌표를 맞바꾼 것이다. 따라서 $W$는 좌표의 자리를 바꾸는 사상 여섯 개로 이루어지고, $O$는 $3, 2, 1$을 늘어놓은 여섯 점이다. 자리마다 $3$, $2$, $1$이 두 번씩 나오므로 평균은 $(2, 2, 2)$이다. $F$는 세 좌표가 같은 벡터 전체이고, $x - (2, 2, 2) = (1, 0, -1)$은 $F$와 직교하므로 1과 맞는다.

$O$의 점의 좌표는 모두 양수이므로 모든 $w \in W$에서 $\langle x, w(x) \rangle > 0$이다. $\operatorname{span} \Phi$가 $\mathbb{R}^3$이 아니어서 2의 가정이 성립하지 않는다.
:::

:::exercise[가지 둘인 세 거울이 유한군을 만들 때]
$p, q \ge 2$가 정수이고 $M$이 $m(1, 2) = p$, $m(2, 3) = q$, $m(1, 3) = 2$인 크기가 $3$인 콕세터 행렬이라 하자. $W$는 $M$의 콕세터 군이다.

1. 모든 실수 $x$, $y$, $z$에서 $v = x\alpha_1 + y\alpha_2 + z\alpha_3$의 $B(v, v)$를 제곱 세 개의 일차결합으로 적고, $W$가 유한군인 것은 정확히
   $$
   \Bigl(\cos\frac{\pi}{p}\Bigr)^2 + \Bigl(\cos\frac{\pi}{q}\Bigr)^2 < 1
   $$
   일 때임을 보여라.
2. 1의 부등식이 성립하는 것은 정확히 $\dfrac{1}{p} + \dfrac{1}{q} > \dfrac{1}{2}$일 때임을 보여라.
3. $p = 3$일 때 $W$가 유한군이 되는 $q$를 모두 구하고, $p = 2$일 때도 구하라.
:::

:::solution
$c = \cos(\pi/p)$, $d = \cos(\pi/q)$로 쓴다. [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식]]의 정의에 의해 $B(\alpha_1, \alpha_2) = -c$, $B(\alpha_2, \alpha_3) = -d$, $B(\alpha_1, \alpha_3) = -\cos(\pi/2) = 0$이다.

**1.** 전개하면
$$
\begin{aligned}
&B(v, v) \\
&= x^2 + y^2 + z^2 - 2cxy - 2dyz \\
&= (x - cy)^2 + (z - dy)^2 \\
&\quad + (1 - c^2 - d^2)\,y^2
\end{aligned}
$$
이다. $1 - c^2 - d^2 > 0$이면 이 값은 $0$ 이상이고, $0$이면 $y = 0$이고 $x = cy = 0$, $z = dy = 0$이다. $B$는 대칭인 쌍선형 범함수이므로 내적이다. $1 - c^2 - d^2 \le 0$이면 $y = 1$, $x = c$, $z = d$인 $v \ne 0$에서 $B(v, v) = 1 - c^2 - d^2 \le 0$이므로 $B$는 내적이 아니다. [[finite-coxeter-groups-are-positive-definite|콕세터 군이 유한한 것은 형식이 내적일 때이다]]의 (1)에 의해 $W$가 유한군인 것은 정확히 $c^2 + d^2 < 1$일 때이다.

**2.** $p, q \ge 2$이므로 $\pi/p$, $\pi/q$, $\pi/2 - \pi/p$는 모두 $0$ 이상 $\pi/2$ 이하이다. [[inverse-cosine|아크코사인]]의 (1)에 의해 $\cos$는 $[0, \pi]$에서 순감소이고 $\cos(\pi/2) = 0$이므로 $[0, \pi/2]$에서 코사인의 값은 $0$ 이상이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1))에 의해
$$
\cos\Bigl(\frac{\pi}{2} - \frac{\pi}{p}\Bigr) = \sin\frac{\pi}{p}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $1 - c^2 = (\sin(\pi/p))^2$이므로, $c^2 + d^2 < 1$인 것은 $d^2 < (\sin(\pi/p))^2$인 것과 같다. $d$와 $\sin(\pi/p)$는 모두 $0$ 이상이므로 이것은
$$
\cos\frac{\pi}{q} < \cos\Bigl(\frac{\pi}{2} - \frac{\pi}{p}\Bigr)
$$
와 같고, 순감소이므로 $\pi/q > \pi/2 - \pi/p$와 같다. $\pi$로 나누면 $\tfrac{1}{p} + \tfrac{1}{q} > \tfrac{1}{2}$이다.

**3.** $p = 3$이면 조건은 $\tfrac{1}{q} > \tfrac{1}{2} - \tfrac{1}{3} = \tfrac{1}{6}$, 곧 $q < 6$이므로 $q = 2, 3, 4, 5$이다. 경계인 $q = 6$에서는 1의 부등식의 왼쪽이 꼭 $1$이 되어 $W$가 무한군이다. $p = 2$이면 $\tfrac{1}{2} + \tfrac{1}{q} > \tfrac{1}{2}$이므로 $2$ 이상의 모든 정수 $q$에서 $W$는 유한군이다.
:::

:::exercise[반사로 생성되지만 안정자는 아닌 부분군]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계이고, $\Psi \subseteq \Phi$도 $E$ 안의 반사 근계라 하자. $X \subseteq E$일 때 $X$의 모든 점을 고정하는 $w \in W(\Phi)$ 전체의 집합을 $X$의 고정군이라 부르자. [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]의 (5)에 의해 고정군은 언제나 $\Phi$의 일부 근의 반사들로 생성된다.

1. $W(\Psi)$가 어떤 $X \subseteq E$의 고정군인 것은 정확히 $\Phi \cap \operatorname{span} \Psi = \Psi$일 때임을 보여라.
2. $\Phi = \Phi(\mathrm{B}_3) = \{\pm e_i \pm e_j : i < j\} \cup \{\pm e_i\} \subseteq \mathbb{R}^3$에서 다음 $\Psi$마다 $W(\Psi)$가 고정군인지 판정하라.
   - $\Psi_1 = \{\pm e_1, \pm e_2, \pm e_3\}$
   - $\Psi_2 = \{\pm(e_1 - e_2), \pm(e_1 + e_2)\}$
   - $\Psi_3 = \{e_i - e_j : i \ne j\}$
:::

:::solution
**1.** $\Phi \cap \operatorname{span} \Psi = \Psi$라 하자. $X$를 $\operatorname{span} \Psi$의 직교 여공간이라 하면 [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $X$와 직교하는 벡터 전체는 $\operatorname{span} \Psi$이다. 그러므로 $\Phi_X = \Phi \cap \operatorname{span} \Psi = \Psi$이고, 닫힌 방과 안정자의 (5)에 의해 $X$의 고정군은 $W(\Phi_X) = W(\Psi)$이다.

거꾸로 $W(\Psi)$가 $X$의 고정군이라 하자. $\beta \in \Psi$이면 $s_\beta \in W(\Psi)$는 $X$의 모든 점을 고정하므로 [[root-system|근계]]의 (1)의 (ii)에 의해 $\beta \perp X$이다. 따라서 $\operatorname{span} \Psi$의 모든 벡터는 $X$와 직교한다. $\alpha \in \Phi \cap \operatorname{span} \Psi$라 하자. $\alpha \perp X$이므로 $s_\alpha$는 $X$의 모든 점을 고정하고, $s_\alpha \in W(\Psi)$이다. [[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (4)를 $\Psi$에 쓰면 $\hat{\alpha} \in \hat{\Psi}$이므로 $\alpha$는 어떤 $\beta \in \Psi$의 실수배이다. $\beta \in \Phi$이고 $\mathbb{R}\beta \cap \Phi = \{\beta, -\beta\}$이므로([[reflection-root-system|반사 근계]]의 조건 (ii)) $\alpha$는 $\beta$이거나 $-\beta$이고 $\alpha \in \Psi$이다. $\Psi \subseteq \Phi \cap \operatorname{span} \Psi$는 언제나 성립하므로 둘은 같다.

**2.** $\Psi_1$과 $\Psi_2$는 $\{\alpha, -\alpha\}$ 꼴의 집합 가운데 서로 직교하는 것들의 합집합이므로 반사 근계의 (5)와 (4)의 (ii)에 의해 반사 근계이다. $\Psi_3$은 [[classical-root-systems|고전형 근계]]의 (1)과 반사 근계의 (2), (4)의 (i)에 의해 반사 근계이다.

- $\operatorname{span} \Psi_1 = \mathbb{R}^3$이고 $e_1 - e_2 \in \Phi$는 $\Psi_1$에 없다. $W(\Psi_1)$은 고정군이 아니다.
- $e_1 = \tfrac{1}{2}(e_1 - e_2) + \tfrac{1}{2}(e_1 + e_2)$은 $\Phi \cap \operatorname{span} \Psi_2$에 있지만 $\Psi_2$에 없다. $W(\Psi_2)$는 고정군이 아니다.
- $\operatorname{span} \Psi_3$의 벡터는 좌표의 합이 $0$이다. $\Phi$의 근 가운데 좌표의 합이 $0$인 것은 $e_i - e_j$뿐이므로 $\Phi \cap \operatorname{span} \Psi_3 = \Psi_3$이고, $W(\Psi_3)$은 고정군이다. 실제로 $X = \{(1, 1, 1)\}$과 직교하는 근은 정확히 $\Psi_3$의 근이다.

반사로 생성된 부분군이라고 해서 모두 고정군인 것은 아니다.
:::

:::exercise[두 궤도 사이의 가장 짧은 거리]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계, $\Delta = \{\alpha_1, \dots, \alpha_n\}$이 그 단순계($\alpha_i$는 서로 다르다)이고 $W = W(\Phi)$라 하자. $x, y \in \overline{C}_\Delta$라 하자.

1. $y$의 궤도의 모든 점 $z$에서 $y - z$는 단순근에 $0$ 이상인 실수를 곱해 더한 것임을 보여라. [[orbit-lengths|궤도의 점과 길이]]의 $\operatorname{N}(z)$에 대한 귀납법을 써라.
2. 모든 $w, w' \in W$에서
   $$
   \lVert w(x) - w'(y) \rVert \ge \lVert x - y \rVert
   $$
   임을 보여라. $x \in C_\Delta$이고 $w = 1$이면 등호는 언제 성립하는가?
3. $n \ge 2$이고 $a_1 \ge \cdots \ge a_n$, $b_1 \ge \cdots \ge b_n$이 실수라 하자. 모든 $\sigma \in S_n$에서
   $$
   \sum_{i=1}^{n} a_i b_{\sigma(i)} \le \sum_{i=1}^{n} a_i b_i
   $$
   임을 1을 써서 보여라.
:::

:::solution
**1.** $z$가 $y$의 궤도의 점이라 하자. $\operatorname{N}(z) = 0$이면 궤도의 점과 길이의 (3)에 의해 $z \in \overline{C}_\Delta$이고, [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]의 (2)에 의해 $z = y$이다. 이때 $y - z = 0$이고 계수를 모두 $0$으로 두면 된다.

$\operatorname{N}(z) \ge 1$이고, 값이 $\operatorname{N}(z) - 1$인 궤도의 점에서는 주장이 성립한다고 하자. $z \notin \overline{C}_\Delta$이므로 $\langle z, \alpha_i \rangle < 0$인 $i$가 있다. 궤도의 점과 길이의 (3)에 의해 $z_1 = s_i(z)$에서 $\operatorname{N}(z_1) = \operatorname{N}(z) - 1$이다. [[root-system|근계]]의 반사의 식에 의해
$$
z_1 = z + c\,\alpha_i, \quad c = -\frac{2\langle z, \alpha_i \rangle}{\langle \alpha_i, \alpha_i \rangle} > 0
$$
이므로 $y - z = (y - z_1) + c\,\alpha_i$이다. $z_1$도 궤도의 점이므로 귀납 가정에 의해 오른쪽 첫 항은 단순근에 $0$ 이상인 실수를 곱해 더한 것이고, $c > 0$이므로 $y - z$도 그렇다.

**2.** $w$는 직교사상이고 전단사이므로([[finite-reflection-group|유한 반사군]]의 (1)) $\lVert w(x) - w'(y) \rVert = \lVert x - w^{-1}w'(y) \rVert$이다. $z = w^{-1}w'(y)$라 하자. $\lVert z \rVert = \lVert y \rVert$이므로
$$
\begin{aligned}
&\lVert x - z \rVert^2 - \lVert x - y \rVert^2 \\
&\quad = 2\langle x, y \rangle - 2\langle x, z \rangle \\
&\quad = 2\langle x, y - z \rangle
\end{aligned}
$$
이다. 1에 의해 $y - z = c_1\alpha_1 + \cdots + c_n\alpha_n$이고 모든 $c_i \ge 0$인 실수가 있다. $x \in \overline{C}_\Delta$이므로 $\langle x, y - z \rangle = c_1\langle x, \alpha_1 \rangle + \cdots + c_n\langle x, \alpha_n \rangle \ge 0$이고, 부등식이 성립한다.

$x \in C_\Delta$이고 $w = 1$이면 $z = w'(y)$이다. 모든 $\langle x, \alpha_i \rangle > 0$이므로 등호가 성립하면 모든 $c_i = 0$이고 $w'(y) = y$이다. 거꾸로 $w'(y) = y$이면 등호가 성립한다. 곧 등호는 정확히 $w'(y) = y$일 때 성립한다.

**3.** $\Phi = \{e_i - e_j : i \ne j\} \subseteq \mathbb{R}^n$이라 하자. [[classical-root-systems|고전형 근계]]의 (1)에 의해 $\Phi$는 좌표의 합이 $0$인 부분공간 $H$ 안의 근계이고 $\alpha_i = e_i - e_{i+1}$($1 \le i \le n - 1$)은 밑이다. [[reflection-root-system|반사 근계]]의 (2)와 (4)의 (i)에 의해 $\Phi$는 $\mathbb{R}^n$ 안의 반사 근계이다. [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (4)에 의해 $\alpha_1, \dots, \alpha_{n-1}$은 $H$ 안에서 단순계이고, 단순계의 두 조건은 근을 단순근의 일차결합으로 적는 것만 말하므로 $\mathbb{R}^n$ 안에서도 단순계이다.

$s_{e_i - e_j}(x) = x - (x_i - x_j)(e_i - e_j)$는 $x$의 $i$번째와 $j$번째 좌표를 맞바꾼 것이다. $S_n$의 모든 원소는 이웃한 두 수를 맞바꾸는 호환의 곱이므로([[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (1)), 좌표의 자리를 바꾸는 사상은 모두 $W(\Phi)$에 속한다. 특히 $z = (b_{\sigma(1)}, \dots, b_{\sigma(n)})$은 $b = (b_1, \dots, b_n)$의 궤도의 점이다.

$a = (a_1, \dots, a_n)$과 $b$에서 $\langle a, \alpha_i \rangle = a_i - a_{i+1} \ge 0$, $\langle b, \alpha_i \rangle = b_i - b_{i+1} \ge 0$이므로 두 점은 닫힌 방에 있다. 1에 의해 $b - z$는 단순근에 $0$ 이상인 실수를 곱해 더한 것이고, 따라서 $\langle a, b - z \rangle \ge 0$이다. 이것이 $\langle a, z \rangle \le \langle a, b \rangle$, 곧 원하는 부등식이다.
:::

:::exercise[제곱이 1 인 원소는 서로 직교하는 거울의 곱]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계이고 $w \in W(\Phi)$, $w^2 = 1$이라 하자.
$$
\begin{aligned}
E_+ &= \{v \in E : w(v) = v\}, \\
E_- &= \{v \in E : w(v) = -v\}
\end{aligned}
$$
라 하고 $k = \dim E_-$라 하자.

1. $E_- = E_+^\perp$임을 보여라.
2. $w = s_{\beta_1} \cdots s_{\beta_k}$이고 둘씩 서로 직교하는 근 $\beta_1, \dots, \beta_k \in \Phi \cap E_-$가 있음을 보여라.
3. $\Phi = \{e_i - e_j : i \ne j\} \subseteq \mathbb{R}^3$에는 서로 직교하는 두 근이 없음을 확인하고, $W(\Phi)$에서 제곱이 $1$인 원소를 모두 적어라.
:::

:::solution
**1.** $w$는 직교사상이다([[finite-reflection-group|유한 반사군]]의 (1)). $a \in E_+$, $b \in E_-$이면 $\langle a, b \rangle = \langle w(a), w(b) \rangle = -\langle a, b \rangle$이므로 $\langle a, b \rangle = 0$이다. 따라서 $E_- \subseteq E_+^\perp$이다.

모든 $v \in E$에서
$$
v = \tfrac{1}{2}(v + w(v)) + \tfrac{1}{2}(v - w(v))
$$
이고, $w^2 = 1$이므로 첫 항은 $E_+$, 둘째 항은 $E_-$에 속한다. $v \in E_+^\perp$이고 $v = a + b$($a \in E_+$, $b \in E_-$)이면 $0 = \langle v, a \rangle = \langle a, a \rangle + \langle b, a \rangle = \langle a, a \rangle$이므로 $a = 0$이고 $v = b \in E_-$이다. 따라서 $E_+^\perp \subseteq E_-$이다.

**2.** $k$에 대한 귀납법을 쓴다. $k = 0$이면 1의 분해에 의해 모든 $v$가 $E_+$에 속하므로 $w = 1$이고, 근을 하나도 쓰지 않은 곱이다.

$k \ge 1$이고, $-1$배로 보내는 벡터의 공간의 차원이 $k - 1$인 원소에서는 주장이 성립한다고 하자. $w$는 $E_+$의 모든 점을 고정하므로 [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]의 (5)에 의해 $w \in W(\Phi_{E_+})$이다. $k \ge 1$이므로 $w \ne 1$이고, 따라서 $\Phi_{E_+} \ne \emptyset$이다. $\beta \in \Phi_{E_+}$를 하나 잡으면 $\beta \perp E_+$이므로 1에 의해 $\beta \in E_-$이고 $w(\beta) = -\beta$이다.

$w' = s_\beta w \in W(\Phi)$라 하자. 유한 반사군의 (2)에 의해 $ws_\beta w^{-1} = s_{w(\beta)} = s_{-\beta} = s_\beta$이므로 $w$와 $s_\beta$는 교환하고 $w'^2 = s_\beta^2w^2 = 1$이다. $w'$이 $-1$배로 보내는 벡터의 공간 $E'_-$를 구하자. $a \in E_+$, $b \in E_-$이면 $a \perp \beta$이므로
$$
w'(a + b) = s_\beta(a - b) = a - s_\beta(b)
$$
이다. $b \in E_-$이고 $\beta \in E_-$이므로 $s_\beta(b) \in E_-$이다. 1의 분해는 하나뿐이므로($E_+ \cap E_- = \{0\}$) $w'(a + b) = -a - b$인 것은 정확히 $a = 0$이고 $s_\beta(b) = b$일 때, 곧 $a = 0$이고 $b \perp \beta$일 때이다([[root-system|근계]]의 (1)의 (ii)). 따라서
$$
E'_- = \{b \in E_- : b \perp \beta\}
$$
이고, 이것은 내적공간 $E_-$ 안에서 $\mathbb{R}\beta$의 직교 여공간이므로 [[orthogonal-complement|직교 여공간]]의 (4)에 의해 차원이 $k - 1$이다.

귀납 가정에 의해 $w' = s_{\beta_2} \cdots s_{\beta_k}$이고 둘씩 직교하는 $\beta_2, \dots, \beta_k \in \Phi \cap E'_-$가 있다. $\beta_1 = \beta$로 두면 이 근들은 모두 $E_-$에 속하고 $\beta_1$과 직교하며, $w = s_\beta w' = s_{\beta_1}s_{\beta_2} \cdots s_{\beta_k}$이다.

**3.** 서로 다른 두 근 $e_i - e_j$와 $e_k - e_l$에서 $\{i, j\}$와 $\{k, l\}$은 원소가 셋인 집합의 두 원소 부분집합이므로 공통 원소가 있다. $\{i, j\} = \{k, l\}$이면 내적은 $2$나 $-2$이고, 공통 원소가 하나이면 $1$이나 $-1$이다. 어느 것도 $0$이 아니므로 서로 직교하는 두 근은 없다.

2에 의해 제곱이 $1$인 원소에서는 $k \le 1$이다. $k = 0$이면 $1$이고, $k = 1$이면 근의 반사이다. 거꾸로 $1$과 근의 반사는 제곱이 $1$이다. 따라서 $1$, $s_{e_1 - e_2}$, $s_{e_2 - e_3}$, $s_{e_1 - e_3}$의 네 개가 전부이다. 좌표를 바꾸는 군으로 보면 항등치환과 세 호환이다.
:::
