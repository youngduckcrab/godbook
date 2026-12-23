---
written_by: Claude
status: reviewed
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.1.1 Definition and basic properties, Exercise 2.4 (p.41) — 문제 '두 힐베르트 공간의 곱의 두 노름'의 3번과 같은 방법(두 점 위의 ℓ^∞ 노름이 내적에서 오지 않는다는 것을 평행사변형 법칙으로 보인다)"
added: 2026-12-23
---

:::exercise[반공간으로의 사영]
$\mathbb{K} = \mathbb{R}$이고 $H = \ell^2(\mathbb{N})$이다. $a(n) = 2^{-n}$으로 $a \in H$를 정하고
$$
K = \{y \in H : \langle y, a \rangle \ge 1\}
$$
이라 하자.

1. $K$가 공집합이 아닌 닫힌 볼록집합임을 보이고, $x \notin K$일 때
   $$
   \operatorname{near}_K(x) = x + \frac{1 - \langle x, a \rangle}{\lVert a \rVert^2}\, a
   $$
   임을 보여라.
2. $\operatorname{near}_K(0)$, $\operatorname{near}_K(e_1)$과 두 점에서 $K$까지의 거리를 구하라.
:::

:::solution
$\lVert a \rVert^2 = \sum_{n=1}^{\infty} 4^{-n} = \frac{1}{3}$이다.

**1.** $\langle 3a, a \rangle = 1$이므로 $3a \in K$이다. $y, z \in K$이고 $0 \le t \le 1$이면 $\langle (1-t)y + tz, a \rangle \ge (1 - t) + t = 1$이므로 $K$는 볼록이다. $y$를 $\langle y, a \rangle$로 보내는 사상은 [[hilbert-space|힐베르트 공간]]의 (5)에 의해 연속이고 $K$는 닫힌집합 $\{r \in \mathbb{R} : r \ge 1\}$의 역상이므로 닫혀 있다. 따라서 $\operatorname{near}_K$가 정해진다.

$x \notin K$라 하고 $\mu = \dfrac{1 - \langle x, a \rangle}{\lVert a \rVert^2} > 0$, $w = x + \mu a$로 두자. $\langle w, a \rangle = \langle x, a \rangle + \mu \lVert a \rVert^2 = 1$이므로 $w \in K$이다. $y \in K$이면
$$
\begin{aligned}
&\langle x - w, y - w \rangle \\
&\quad = -\mu \bigl(\langle a, y \rangle - \langle a, w \rangle\bigr) \\
&\quad = -\mu \bigl(\langle y, a \rangle - 1\bigr) \le 0
\end{aligned}
$$
이다. [[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]]의 (3)과 (2)에 의해 $w = \operatorname{near}_K(x)$이다.

**2.** $\langle 0, a \rangle = 0$이므로 $\operatorname{near}_K(0) = 3a$이고 거리는 $3 \lVert a \rVert = \sqrt{3}$이다. $\langle e_1, a \rangle = \frac{1}{2}$이므로 $\operatorname{near}_K(e_1) = e_1 + \frac{3}{2} a$이고 거리는 $\frac{3}{2} \lVert a \rVert = \frac{\sqrt{3}}{2}$이다.
:::

:::exercise[두 조건을 만족하는 가장 짧은 벡터]
$\ell^2(\mathbb{N})$에서 $a(n) = 2^{-n}$, $b(n) = 3^{-n}$으로 두고
$$
\begin{aligned}
K = \{x \in \ell^2(\mathbb{N}) : {}&\langle x, a \rangle = 1, \\
&\langle x, b \rangle = 0\}
\end{aligned}
$$
이라 하자.

1. $w \in K$이고 $w$가 $a$와 $b$의 일차결합이면, 모든 $x \in K$에서 $\lVert w \rVert \le \lVert x \rVert$이고 등호는 $x = w$일 때만 성립함을 보여라.
2. 그런 $w$와 $\lVert w \rVert$를 구하라.
:::

:::solution
**1.** $x \in K$이면 $\langle x - w, a \rangle = 0$이고 $\langle x - w, b \rangle = 0$이므로 $x - w$는 $a$와 $b$의 일차결합인 $w$와 직교한다. 따라서
$$
\lVert x \rVert^2 = \lVert w \rVert^2 + \lVert x - w \rVert^2 \ge \lVert w \rVert^2
$$
이고 등호는 $\lVert x - w \rVert = 0$일 때만 성립한다.

**2.** [[geometric-series|등비급수]]의 (2)에 의해
$$
\begin{aligned}
\langle a, a \rangle &= \sum_{n=1}^{\infty} 4^{-n} = \frac{1}{3}, \\
\langle a, b \rangle &= \langle b, a \rangle = \sum_{n=1}^{\infty} 6^{-n} = \frac{1}{5}, \\
\langle b, b \rangle &= \sum_{n=1}^{\infty} 9^{-n} = \frac{1}{8}
\end{aligned}
$$
이다. $w = \alpha a + \beta b$로 두면 $w \in K$라는 조건은
$$
\frac{\alpha}{3} + \frac{\beta}{5} = 1, \qquad \frac{\alpha}{5} + \frac{\beta}{8} = 0
$$
이다. 둘째 식에서 $\beta = -\frac{8}{5} \alpha$이고, 첫째 식에 넣으면 $\alpha \bigl(\frac{1}{3} - \frac{8}{25}\bigr) = \frac{\alpha}{75} = 1$이다. 따라서 $\alpha = 75$, $\beta = -120$이고
$$
w = 75a - 120b
$$
이다. 노름은 $\lVert w \rVert^2 = 75\, \langle w, a \rangle - 120\, \langle w, b \rangle = 75$에서 $\lVert w \rVert = 5\sqrt{3}$이다.

첫 조건만 두면 가장 짧은 벡터는 $3a$이고 그 노름은 $\sqrt{3}$이다. $a$와 $b$의 방향이 가까워서, $b$에 직교하면서 $a$와의 내적이 $1$이 되려면 다섯 배로 길어야 한다.
:::

:::exercise[두 힐베르트 공간의 곱의 두 노름]
$V$, $W$는 $\mathbb{K}$ 위의 힐베르트 공간이다. 벡터공간 $V \times W$에 다음을 준다.
$$
\begin{aligned}
&\langle (x, y), (x', y') \rangle = \langle x, x' \rangle + \langle y, y' \rangle, \\
&\lVert (x, y) \rVert_m = \max\{\lVert x \rVert, \lVert y \rVert\}
\end{aligned}
$$

1. 첫째 식이 $V \times W$ 위의 내적임을 보여라.
2. 이 내적으로 $V \times W$가 힐베르트 공간임을 보여라.
3. $\lVert \cdot \rVert_m$이 내적에서 오는 것은 정확히 $V$와 $W$ 가운데 적어도 하나가 영공간일 때임을 보여라.
:::

:::solution
**1.** 첫째 자리에 대한 선형성과 $\langle (x', y'), (x, y) \rangle = \overline{\langle (x, y), (x', y') \rangle}$은 두 항 각각에서 나온다. $\langle (x, y), (x, y) \rangle = \lVert x \rVert^2 + \lVert y \rVert^2 \ge 0$이고, 이 값이 $0$이면 $x = 0_V$, $y = 0_W$이다.

**2.** $\lVert \cdot \rVert_m$은 [[normed-space|노름공간]]의 (7)의 노름이므로 [[banach-space|바나흐 공간]]의 (5)에 의해 $V \times W$는 $\lVert \cdot \rVert_m$으로 바나흐 공간이다. 내적이 정하는 노름은 $\lVert (x, y) \rVert = \sqrt{\lVert x \rVert^2 + \lVert y \rVert^2}$이고
$$
\begin{aligned}
\lVert (x, y) \rVert_m &\le \lVert (x, y) \rVert \\
&\le \sqrt{2}\, \lVert (x, y) \rVert_m
\end{aligned}
$$
이다. 두 노름이 동치이므로 바나흐 공간의 (6)에 의해 $V \times W$는 내적이 정하는 노름으로도 바나흐 공간이다. 곧 힐베르트 공간이다.

**3.** $W = \{0_W\}$이면 $\lVert (x, 0_W) \rVert_m = \lVert x \rVert$이므로 $\lVert \cdot \rVert_m$은 1번의 내적이 정하는 노름과 같다. $V = \{0_V\}$일 때도 같다.

두 공간이 모두 영공간이 아니면 단위벡터 $v \in V$, $w \in W$가 있다. $p = (v, 0_W)$, $q = (0_V, w)$로 두면 $p + q = (v, w)$, $p - q = (v, -w)$이므로 네 벡터의 $\lVert \cdot \rVert_m$은 모두 $1$이다. 그러면
$$
\begin{aligned}
\lVert p + q \rVert_m^2 + \lVert p - q \rVert_m^2 &= 2, \\
2 \lVert p \rVert_m^2 + 2 \lVert q \rVert_m^2 &= 4
\end{aligned}
$$
이므로 평행사변형 법칙이 깨지고, [[jordan-von-neumann-theorem|요르단–폰 노이만 정리]]의 (1)에 의해 $\lVert \cdot \rVert_m$은 내적에서 오지 않는다.
:::

:::exercise[노름으로 알아보는 직교사영]
$H$는 힐베르트 공간이고 $P \in \mathscr{L}(H)$는 $P \circ P = P$이며 $\lVert P \rVert_{\mathrm{op}} \le 1$이라 하자. $P$가 자신의 상으로의 직교사영임을 다음 순서로 보여라.

1. $N = \operatorname{Ker} P$라 할 때 $x \in N^\perp$이면 $Px = x$이다.
2. $P = \operatorname{proj}_{N^\perp}$이고 $P$의 상은 $N^\perp$이다.
:::

:::solution
**1.** $x \in N^\perp$라 하자. $P(Px - x) = Px - Px = 0$이므로 $Px - x \in N$이고, $x$와 $Px - x$는 직교한다. 따라서
$$
\begin{aligned}
\lVert x \rVert^2 &\ge \lVert Px \rVert^2 \\
&= \lVert x + (Px - x) \rVert^2 \\
&= \lVert x \rVert^2 + \lVert Px - x \rVert^2
\end{aligned}
$$
이다. 첫 부등식에 $\lVert P \rVert_{\mathrm{op}} \le 1$을 썼다. 그러므로 $\lVert Px - x \rVert = 0$이고 $Px = x$이다.

**2.** $P$는 유계 작용소이므로 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)에 의해 $N$은 $H$의 닫힌 부분공간이다. [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 모든 $x \in H$는 $x = y + z$, $y \in N$, $z \in N^\perp$로 쓰인다. 같은 항목의 (3)의 (iii)에 의해 $z = x - \operatorname{proj}_N x = \operatorname{proj}_{N^\perp} x$이다. 1번에 의해
$$
Px = Py + Pz = z = \operatorname{proj}_{N^\perp} x
$$
이다. 이 상은 $N^\perp$에 들고, 1번에 의해 $N^\perp$의 모든 벡터가 상에 든다.
:::

:::exercise[무게를 준 내적의 완비화]
$V = \mathrm{c}_{00}(\mathbb{N})$에 내적 $\langle x, y \rangle_4 = \sum_{n=1}^{\infty} 4^{-n} x(n)\, \overline{y(n)}$을 주고, 이 내적이 정하는 노름을 $\lVert \cdot \rVert_4$로 쓴다. $x \in V$에 대하여 $(Jx)(n) = 2^{-n} x(n)$으로 $J : V \to \ell^2(\mathbb{N})$을 정한다.

1. $(\ell^2(\mathbb{N}), J)$가 $V$의 완비화임을 보여라.
2. $V$ 위의 두 선형사상 $\varphi(x) = \sum_{n=1}^{\infty} x(n)$과 $\psi(x) = \sum_{n=1}^{\infty} 3^{-n} x(n)$ 가운데 유계인 것을 가려내고, 유계이면 작용소 노름을 구하라.
3. 모든 $x \in V$에서 $\psi(x) = \langle x, v \rangle_4$인 $v \in V$가 없음을 보여라.
:::

:::solution
$x \in V$이면 $x(n) \ne 0$인 $n$이 유한 개이므로 위의 합은 모두 유한 합이다.

**1.** $J$는 선형이고
$$
\begin{aligned}
\langle Jx, Jy \rangle &= \sum_{n=1}^{\infty} 2^{-n} x(n)\, 2^{-n}\, \overline{y(n)} \\
&= \langle x, y \rangle_4
\end{aligned}
$$
이다. $z \in \mathrm{c}_{00}(\mathbb{N})$이면 $n$에서의 값이 $2^n z(n)$인 $x \in V$에서 $Jx = z$이므로 $J(V) = \mathrm{c}_{00}(\mathbb{N})$이다. 이것은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수]]의 (4)에 의해 $\ell^2(\mathbb{N})$에서 조밀하다. $\ell^2(\mathbb{N})$은 [[hilbert-space|힐베르트 공간]]의 (4)에 의해 힐베르트 공간이므로 [[completion-of-an-inner-product-space|내적공간의 완비화]]의 두 조건이 성립한다.

**2.** $\lVert e_n \rVert_4 = 2^{-n}$인데 $\varphi(e_n) = 1$이다. $|\varphi(e_n)| \le c\, \lVert e_n \rVert_4$이면 $c \ge 2^n$이어야 하므로 모든 $n$에서 통하는 $c$가 없다. $\varphi$는 유계가 아니다.

$x(n) = 2^n (Jx)(n)$이므로 $u(n) = \bigl(\frac{2}{3}\bigr)^n$으로 두면
$$
\psi(x) = \sum_{n=1}^{\infty} \Bigl(\frac{2}{3}\Bigr)^n (Jx)(n) = \langle Jx, u \rangle
$$
이다. $\lVert u \rVert^2 = \sum_{n=1}^{\infty} \bigl(\frac{4}{9}\bigr)^n = \dfrac{4/9}{5/9} = \dfrac{4}{5}$이므로 $u \in \ell^2(\mathbb{N})$이고 $|\psi(x)| \le \lVert u \rVert\, \lVert Jx \rVert = \lVert u \rVert\, \lVert x \rVert_4$이다. 곧 $\psi$는 유계이다. $h$를 $\langle h, u \rangle$로 보내는 $\ell^2(\mathbb{N})$ 위의 유계 범함수가 내적공간의 완비화의 (3)의 하나뿐인 연장이므로, 그 (3)과 [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (1)에 의해
$$
\lVert \psi \rVert_{\mathrm{op}} = \lVert u \rVert = \frac{2}{\sqrt{5}}
$$
이다.

**3.** 그런 $v$가 있으면 $x = e_n$을 넣어 모든 $n$에서 $3^{-n} = 4^{-n}\, \overline{v(n)}$이다. 그러면 $v(n) = \bigl(\frac{4}{3}\bigr)^n$이고 $0$인 값이 하나도 없으므로 $v \notin \mathrm{c}_{00}(\mathbb{N})$이다. 1번의 완비화로 옮기면 $\psi$를 나타내는 벡터 $u$가 있지만 $u$는 $J$의 상에 들지 않는다.
:::

:::exercise[줄어드는 닫힌 볼록집합의 교집합]
$H$는 힐베르트 공간이고 $(K_n)$은 $H$의 공집합이 아닌 닫힌 볼록집합의 감소하는 수열이며 $K_1$은 유계라 하자.

1. $w_n = \operatorname{near}_{K_n}(0_H)$로 두고 $m \ge n$이면 $\lVert w_m - w_n \rVert^2 \le \lVert w_m \rVert^2 - \lVert w_n \rVert^2$임을 보여라.
2. $\bigcap \{K_n : n \in \mathbb{N}\} \ne \emptyset$임을 보여라.
3. $K_1$이 유계라는 가정을 빼면 2번이 틀릴 수 있음을 보여라.
4. 힐베르트 공간을 바나흐 공간 $\mathrm{c}_0(\mathbb{N})$으로 바꾸면 2번이 틀림을 보여라. (처음 $n$개의 좌표를 $1$로 고정한 집합을 본다.)
:::

:::solution
$w_n$은 [[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]]의 (2)에 의해 $K_n$에서 하나로 정해지므로, $(w_n)$은 고르는 일 없이 정해진 수열이다.

**1.** $m \ge n$이면 $w_m \in K_m \subseteq K_n$이다. 같은 항목의 (3)의 마지막 부등식을 $x = 0_H$, $w = w_n$, $y = w_m$에 쓰면
$$
\lVert w_n \rVert^2 + \lVert w_m - w_n \rVert^2 \le \lVert w_m \rVert^2
$$
이다.

**2.** 1번에 의해 실수열 $(\lVert w_n \rVert^2)$은 단조증가이고, 모든 $w_n$이 유계인 $K_1$에 들므로 위로 유계이다. 따라서 이 수열은 수렴하고([[monotone-convergence-theorem|단조수렴정리]]의 (1)) 코시 수열이다. 양의 실수 $\varepsilon$에 대하여 $m \ge n \ge M$이면 $\lVert w_m \rVert^2 - \lVert w_n \rVert^2 < \varepsilon^2$인 $M$을 잡으면 1번에 의해 $\lVert w_m - w_n \rVert < \varepsilon$이다. 곧 $(w_n)$은 $H$의 코시 수열이고, [[hilbert-space|힐베르트 공간]]의 (1)에 의해 어떤 $w \in H$로 수렴한다.

$n$을 고정하면 $m \ge n$인 모든 $m$에서 $w_m \in K_n$이고 $K_n$은 닫힌집합이므로 [[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (3)에 의해 $w \in K_n$이다. 따라서 $w$는 모든 $K_n$에 든다.

**3.** $H = \mathbb{R}$이고 $K_n = \{y \in \mathbb{R} : y \ge n\}$이면 $K_n$은 공집합이 아닌 닫힌 볼록집합이고 감소하지만 교집합은 공집합이다.

**4.** $K_n = \{x \in \mathrm{c}_0(\mathbb{N}) : \lVert x \rVert_{\ell^\infty} \le 1,\ k \le n \text{이면 } x(k) = 1\}$로 두자. $e_1 + \cdots + e_n \in K_n$이고, $K_n$은 유계이며 $K_{n+1} \subseteq K_n$이다. $x, y \in K_n$이고 $0 \le t \le 1$이면 $(1 - t)x + ty$도 두 조건을 만족하므로 $K_n$은 볼록이다. $x$를 $x(k)$로 보내는 사상과 노름이 연속이므로 $K_n$은 닫혀 있다. 그러나 모든 $K_n$에 드는 $x$는 모든 $k$에서 $x(k) = 1$이고, 이런 $x$는 [[finitely-supported-and-null-functions|0 으로 가는 함수의 공간]]의 (1)에 의해 $\mathrm{c}_0(\mathbb{N})$에 들지 않는다. $\mathrm{c}_0(\mathbb{N})$은 같은 항목의 (4)에 의해 바나흐 공간이다.
:::

:::exercise[밀기를 섞은 형식과 랙스–밀그램 정리]
$H = \ell^2(\mathbb{N})$이고 $k$는 실수이다. $H$ 위의 반쌍선형 형식
$$
a_k(x, y) = \langle x, y \rangle + k\, \langle \mathsf{S}_{+} x, y \rangle
$$
를 생각한다.

1. $|k| < 1$이면 $a_k$가 유계이고 상수 $1 - |k|$로 강압적임을 보여라.
2. $|k| < 1$이고 $m$이 자연수일 때, 모든 $x \in H$에서 $a_k(x, u) = x(m)$인 $u \in H$를 구하라.
3. $a_1$이 강압적이 아님을 보여라.
4. $\varphi(x) = \sum_{n=1}^{\infty} \frac{(-1)^n}{n}\, x(n)$은 $H$ 위의 유계 범함수이지만, 모든 $x \in H$에서 $a_1(x, u) = \varphi(x)$인 $u \in H$는 없음을 보여라.
:::

:::solution
[[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (6)의 (i)에 의해 $\lVert \mathsf{S}_{+} x \rVert = \lVert x \rVert$이고, (5)에 의해 $\langle \mathsf{S}_{+} x, y \rangle = \langle x, \mathsf{S}_{-} y \rangle$이다. $k$가 실수이므로
$$
a_k(x, y) = \langle x,\ y + k\, \mathsf{S}_{-} y \rangle
$$
이다.

**1.** 코시–슈바르츠 부등식에 의해 $|a_k(x, y)| \le (1 + |k|)\, \lVert x \rVert\, \lVert y \rVert$이다. 또
$$
\begin{aligned}
|a_k(x, x)| &\ge \lVert x \rVert^2 - |k|\, |\langle \mathsf{S}_{+} x, x \rangle| \\
&\ge (1 - |k|)\, \lVert x \rVert^2
\end{aligned}
$$
이다.

**2.** $x(m) = \langle x, e_m \rangle$이므로 $u + k\, \mathsf{S}_{-} u = e_m$이면 된다.
$$
u = \sum_{j=0}^{m-1} (-k)^j\, e_{m-j}
$$
로 두자. $\mathsf{S}_{-} e_1 = 0$이고 $\mathsf{S}_{-} e_{n+1} = e_n$이므로
$$
\begin{aligned}
k\, \mathsf{S}_{-} u &= k \sum_{j=0}^{m-2} (-k)^j\, e_{m-j-1} \\
&= -\sum_{j=1}^{m-1} (-k)^j\, e_{m-j}
\end{aligned}
$$
이고($m = 1$이면 둘 다 $0$이다) $u + k\, \mathsf{S}_{-} u = e_m$이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 이것이 하나뿐인 답이다.

**3.** 자연수 $N$에 대하여 $x_N = \dfrac{1}{\sqrt{N}} \sum_{n=1}^{N} (-1)^n e_n$으로 두면 $\lVert x_N \rVert = 1$이다. $2 \le n \le N$에서 $(\mathsf{S}_{+} x_N)(n) = x_N(n-1) = -x_N(n)$이고 $(\mathsf{S}_{+} x_N)(1) = 0$이므로 $\langle \mathsf{S}_{+} x_N, x_N \rangle = -\frac{N-1}{N}$이다. 따라서
$$
a_1(x_N, x_N) = 1 - \frac{N-1}{N} = \frac{1}{N}
$$
이다. 이 값은 얼마든지 작아지므로 $c\, \lVert x_N \rVert^2 \le |a_1(x_N, x_N)|$가 모든 $N$에서 성립하는 $c > 0$은 없다.

**4.** $n$에서의 값이 $\frac{(-1)^n}{n}$인 함수는 [[p-series|p-급수]]의 (1)에 의해 $\ell^2(\mathbb{N})$에 들므로 $\varphi$는 [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (1)에 의해 유계 범함수이다.

$u$가 있다고 하자. $x = e_n$을 넣으면 $\overline{u(n) + u(n+1)} = \frac{(-1)^n}{n}$이고 오른쪽이 실수이므로 $u(n) + u(n+1) = \frac{(-1)^n}{n}$이다. $v(n) = (-1)^n u(n)$으로 두면
$$
\begin{aligned}
&v(n) - v(n+1) \\
&\quad = (-1)^n \bigl(u(n) + u(n+1)\bigr) = \frac{1}{n}
\end{aligned}
$$
이다. $n = 1, \dots, N$에서 더하면 $v(1) - v(N+1) = \sum_{n=1}^{N} \frac{1}{n}$이다. 왼쪽의 절댓값은 $|u(1)| + |u(N+1)| \le 2 \lVert u \rVert$ 이하인데, 오른쪽은 [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 위로 유계가 아니다. 모순이므로 그런 $u$는 없다. 3번에서 강압적이라는 가정이 깨진 형식이므로 랙스–밀그램 정리와 어긋나지 않는다.
:::
