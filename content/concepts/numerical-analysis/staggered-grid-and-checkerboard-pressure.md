---
title: 엇갈린 격자와 바둑판 압력
title_en: Staggered Grids and the Checkerboard Pressure
aliases: [엇갈린 격자, 바둑판 압력, 바둑판 모드, 마커와 칸 방법, MAC 격자, 압력과 속도의 격자 배치, staggered grid, MAC scheme, marker-and-cell grid, checkerboard pressure mode, odd-even decoupling]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65N06", "76M20"]
level: grad
summary: "속도와 압력을 같은 격자점에 두고 가운데 차분을 쓰면 바둑판처럼 번갈아 바뀌는 압력이 방정식에 보이지 않는다. 압력은 칸의 가운데에, 속도의 성분은 칸의 벽에 두면 보이지 않는 압력은 상수뿐이고, 발산과 기울기가 서로 수반이며 헬름홀츠 분해가 격자 위에서 그대로 성립함을 증명한다."
requires: [von-neumann-stability-analysis, standard-basis, complex-inner-product-space, kernel-and-range-of-complex-adjoint, complex-orthogonal-complement, taylor-theorem]
proof: full
sources:
  - ref: rosilho-de-souza-projection-methods
    loc: "4.1.1절 (pp.35–36), 4.1.2절 (pp.36–37)"
    checked: original
    note: "출처는 평면의 정사각형에서 두 격자를 견준다. 모든 변수를 한 점에 두고 가운데 차분을 쓰면 짝수 번째와 홀수 번째 점의 압력이 떨어져 나가 바둑판 모양의 답이 섞인다고 설명하고, 서로 독립인 압력 네 가지를 그림으로 보인다. 예 '평면의 네 무리'가 같은 무늬이다. 엇갈린 격자의 발산과 기울기의 식을 적고, 벽 가까이에서는 벽의 값을 쓰는 한쪽 차분을 쓴다. 주기격자에서 차원과 격자의 크기를 일반으로 둔 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
  - ref: maeda-soga-chorin-projection
    loc: "2.1절, 보조정리 2.1 (p.5), 2.1절의 격자의 분할 (p.6), 2.2절, 정리 2.6 (p.7)"
    checked: original
    note: "출처는 3차원 유계 영역의 한 점에 모은 격자에서 가운데 차분을 쓴다. 보조정리 2.1 은 이산 발산과 기울기의 부분합으로, (2)의 둘째 등식에 해당한다. 가운데 차분이 두 칸 건너의 점만 잇기 때문에 격자를 좌표의 홀짝에 따라 여덟 무리로 나누는데, 이것이 n = 3 일 때 (1)의 (iii)의 무리이다. 정리 2.6 의 이산 헬름홀츠–호지 분해는 속도가 경계에서 0 이고 여덟 무리마다 퍼텐셜의 합이 0 이라는 조건으로 하나로 정해진다. (3)은 같은 분해를 주기적인 엇갈린 격자에서 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$과 $N \ge 2$는 자연수이고 $h = 2\pi/N$이다. [[von-neumann-stability-analysis|폰 노이만 안정성 해석]]의 주기격자함수의 공간 $\mathcal{P}_N$, $Q_N = \{0, \dots, N - 1\}^n$, 노름 $\lVert \cdot \rVert_h$, 함수 $E_\mu(l) = \exp(ih\langle \mu, l \rangle)$을 쓴다. 이 노름은 내적
$$
\langle p, q \rangle_h = h^n\sum_{l \in Q_N}p(l)\overline{q(l)}
$$
에서 나온다. $V = (V_1, \dots, V_n) \in \mathcal{P}_N^n$에서는 성분마다의 내적을 더한다. $e_j$는 [[standard-basis|표준기저]]의 원소이다.

**한 점에 모은 격자.** $p$와 $V_j$의 값을 모두 점 $hl$에 둔다.
$$
\begin{aligned}
(\mathsf{G}^{\mathrm{c}}p)_j(l) &= \frac{p(l + e_j) - p(l - e_j)}{2h}, \\
(\mathsf{D}^{\mathrm{c}}V)(l) &= \sum_{j=1}^{n}\bigl(V_j(l + e_j) \\
&\qquad - V_j(l - e_j)\bigr)\frac{1}{2h}
\end{aligned}
$$

**엇갈린 격자.** $p(l)$은 한 변이 $h$인 칸의 가운데 $hl$의 값이고, $V_j(l)$은 칸 $l$과 칸 $l + e_j$ 사이의 벽의 가운데 $h(l + \tfrac12e_j)$의 값이다.
$$
\begin{aligned}
(\mathsf{G}p)_j(l) &= \frac{p(l + e_j) - p(l)}{h}, \\
(\mathsf{D}V)(l) &= \sum_{j=1}^{n}\frac{V_j(l) - V_j(l - e_j)}{h}
\end{aligned}
$$
$h^n(\mathsf{D}V)(l)$은 칸 $l$의 벽으로 나가는 양의 합이다.

다음이 성립한다.

1. (**보이지 않는 압력**) $p \in \mathcal{P}_N$이라 하자.
   - (i) $\mathsf{G}p = 0$인 것은 정확히 $p$가 상수일 때이다.
   - (ii) $N$이 홀수이면 $\mathsf{G}^{\mathrm{c}}p = 0$인 것은 정확히 $p$가 상수일 때이다.
   - (iii) $N$이 짝수이면 $\mathsf{G}^{\mathrm{c}}p = 0$인 것은 정확히 $p(l)$이 $l_1, \dots, l_n$의 홀짝만으로 정해질 때이다. 이런 $p$ 전체는 $2^n$차원이다.
2. (발산과 기울기는 수반이다) 모든 $p \in \mathcal{P}_N$, $V \in \mathcal{P}_N^n$에서
   $$
   \begin{aligned}
   \langle \mathsf{G}p, V \rangle_h &= -\langle p, \mathsf{D}V \rangle_h, \\
   \langle \mathsf{G}^{\mathrm{c}}p, V \rangle_h &= -\langle p, \mathsf{D}^{\mathrm{c}}V \rangle_h
   \end{aligned}
   $$
   이다. 또
   $$
   \begin{aligned}
   &(\mathsf{D}\mathsf{G}p)(l) = \frac{1}{h^2}\sum_{j=1}^{n}\bigl(p(l + e_j) \\
   &\qquad - 2p(l) + p(l - e_j)\bigr), \\
   &(\mathsf{D}^{\mathrm{c}}\mathsf{G}^{\mathrm{c}}p)(l) = \frac{1}{4h^2}\sum_{j=1}^{n}\bigl(p(l + 2e_j) \\
   &\qquad - 2p(l) + p(l - 2e_j)\bigr)
   \end{aligned}
   $$
   이다.
3. (**격자 위의 헬름홀츠 분해**) 모든 $V \in \mathcal{P}_N^n$은 $\mathsf{D}W = 0$인 $W \in \mathcal{P}_N^n$과 $p \in \mathcal{P}_N$으로
   $$
   V = W + \mathsf{G}p
   $$
   로 쓰인다. $W$는 하나로 정해지고 $p$는 상수를 더하는 것만큼 정해지며 $\lVert W \rVert_h \le \lVert V \rVert_h$이다. $V$가 실숫값이면 $W$는 실숫값이고 $p$를 실숫값으로 고를 수 있다. $q \in \mathcal{P}_N$이 $\mathsf{D}V$의 꼴인 것은 정확히 $\sum_{l \in Q_N}q(l) = 0$일 때이다.
4. (정확도) $P : \mathbb{R}^n \to \mathbb{R}$와 $v : \mathbb{R}^n \to \mathbb{R}^n$이 좌표마다 주기가 $2\pi$이고 세 번 연속미분가능하며, 모든 $j$에서 $|\partial_j^3P| \le M$, $|\partial_j^3v_j| \le M$이라 하자. 모든 $l$에서, 엇갈린 격자에서는 $p(l) = P(hl)$, $V_j(l) = v_j(h(l + \tfrac12e_j))$로 둘 때
   $$
   \begin{aligned}
   &\bigl|(\mathsf{G}p)_j(l) - \partial_jP(h(l + \tfrac12e_j))\bigr| \\
   &\quad \le \frac{Mh^2}{24}, \\
   &\bigl|(\mathsf{D}V)(l) - (\operatorname{div}v)(hl)\bigr| \\
   &\quad \le \frac{nMh^2}{24}
   \end{aligned}
   $$
   이다. 모든 값을 점 $hl$에서 읽은 한 점에 모은 격자에서는 점 $hl$에서 같은 부등식이 $24$를 $6$으로 바꾸어 성립한다.
5. (**거의 보이지 않는 압력**)
   - (i) 합이 $0$인 모든 $p \in \mathcal{P}_N$에서 $\lVert p \rVert_h \le \tfrac{\pi}{2}\lVert \mathsf{G}p \rVert_h$이다.
   - (ii) $N \ge 3$이 홀수이고 $\mu$의 모든 좌표가 $\tfrac{N-1}{2}$이면 $p = E_\mu$에서
     $$
     \begin{aligned}
     &\lVert \mathsf{G}^{\mathrm{c}}p \rVert_h \\
     &\ = \frac{\sqrt{n}\,N}{2\pi}\sin\frac{\pi}{N}\,\lVert p \rVert_h \\
     &\ \le \frac{\sqrt{n}}{2}\lVert p \rVert_h, \\
     &\lVert \mathsf{G}p \rVert_h \\
     &\ = \frac{\sqrt{n}\,N}{\pi}\cos\frac{\pi}{2N}\,\lVert p \rVert_h
     \end{aligned}
     $$
     이다.
:::

:::english
Let $n$ and $N \ge 2$ be natural numbers and $h = 2\pi/N$. We use the space $\mathcal{P}_N$ of periodic grid functions, the set $Q_N$, the norm $\lVert \cdot \rVert_h$ and the functions $E_\mu(l) = \exp(ih\langle \mu, l \rangle)$ of the entry on von Neumann stability analysis. The norm comes from the inner product $\langle p, q \rangle_h = h^n\sum_{l \in Q_N}p(l)\overline{q(l)}$, summed over components on $\mathcal{P}_N^n$.

**Collocated grid.** All values sit at the points $hl$, with $(\mathsf{G}^{\mathrm{c}}p)_j(l) = (p(l + e_j) - p(l - e_j))/(2h)$ and $(\mathsf{D}^{\mathrm{c}}V)(l) = \sum_j(V_j(l + e_j) - V_j(l - e_j))/(2h)$.

**Staggered grid.** The value $p(l)$ sits at the centre $hl$ of a cell of side $h$, and $V_j(l)$ at the centre $h(l + \tfrac12e_j)$ of the face between the cells $l$ and $l + e_j$, with $(\mathsf{G}p)_j(l) = (p(l + e_j) - p(l))/h$ and $(\mathsf{D}V)(l) = \sum_j(V_j(l) - V_j(l - e_j))/h$. The number $h^n(\mathsf{D}V)(l)$ is the total outflow through the faces of the cell $l$.

1. (Invisible pressures) (i) $\mathsf{G}p = 0$ if and only if $p$ is constant. (ii) For odd $N$, $\mathsf{G}^{\mathrm{c}}p = 0$ if and only if $p$ is constant. (iii) For even $N$, $\mathsf{G}^{\mathrm{c}}p = 0$ if and only if $p(l)$ depends only on the parities of $l_1, \dots, l_n$; these $p$ form a space of dimension $2^n$.
2. (Divergence and gradient are adjoint) $\langle \mathsf{G}p, V \rangle_h = -\langle p, \mathsf{D}V \rangle_h$ and $\langle \mathsf{G}^{\mathrm{c}}p, V \rangle_h = -\langle p, \mathsf{D}^{\mathrm{c}}V \rangle_h$. Moreover $\mathsf{D}\mathsf{G}p$ is $h^{-2}\sum_j(p(l + e_j) - 2p(l) + p(l - e_j))$, while $\mathsf{D}^{\mathrm{c}}\mathsf{G}^{\mathrm{c}}p$ is $(4h^2)^{-1}\sum_j(p(l + 2e_j) - 2p(l) + p(l - 2e_j))$.
3. (Helmholtz decomposition on the grid) Every $V \in \mathcal{P}_N^n$ is $V = W + \mathsf{G}p$ with $\mathsf{D}W = 0$. The field $W$ is unique, $p$ is unique up to an additive constant, and $\lVert W \rVert_h \le \lVert V \rVert_h$. If $V$ is real-valued, so is $W$, and $p$ can be chosen real-valued. A function $q \in \mathcal{P}_N$ has the form $\mathsf{D}V$ if and only if $\sum_{l \in Q_N}q(l) = 0$.
4. (Accuracy) Let $P$ and $v$ be $2\pi$-periodic in each coordinate and three times continuously differentiable with $|\partial_j^3P| \le M$ and $|\partial_j^3v_j| \le M$. With $p(l) = P(hl)$ and $V_j(l) = v_j(h(l + \tfrac12e_j))$ on the staggered grid, $(\mathsf{G}p)_j(l)$ differs from $\partial_jP(h(l + \tfrac12e_j))$ by at most $Mh^2/24$, and $(\mathsf{D}V)(l)$ from $(\operatorname{div}v)(hl)$ by at most $nMh^2/24$. On the collocated grid, with all values read at $hl$, the same bounds hold at $hl$ with $24$ replaced by $6$.
5. (Almost invisible pressures) (i) If the values of $p$ sum to $0$, then $\lVert p \rVert_h \le \tfrac{\pi}{2}\lVert \mathsf{G}p \rVert_h$. (ii) If $N \ge 3$ is odd, all coordinates of $\mu$ are $\tfrac{N-1}{2}$ and $p = E_\mu$, then $\lVert \mathsf{G}^{\mathrm{c}}p \rVert_h = \tfrac{\sqrt{n}N}{2\pi}\sin\tfrac{\pi}{N}\,\lVert p \rVert_h \le \tfrac{\sqrt{n}}{2}\lVert p \rVert_h$, while $\lVert \mathsf{G}p \rVert_h = \tfrac{\sqrt{n}N}{\pi}\cos\tfrac{\pi}{2N}\,\lVert p \rVert_h$.
:::

## 직관

압력은 속도를 밀어 발산을 $0$으로 맞추는 구실을 합니다. 그러려면 방정식이 압력의 변화를 볼 수 있어야 합니다. 가운데 차분은 한 점에서의 기울기를 양옆 두 점의 차로 잽니다. 정작 그 점의 값은 쓰지 않습니다. 그래서 $1, -1, 1, -1$처럼 번갈아 바뀌는 압력을 넣으면 양옆의 값이 늘 같아 기울기가 $0$으로 나옵니다. 한 칸마다 크게 출렁이는 압력이 방정식에는 상수와 똑같이 보이는 것입니다.

평면에서는 격자점이 가로와 세로의 홀짝에 따라 네 무리로 나뉘고, 무리마다 압력을 따로 더할 수 있습니다. (1)의 $2^n$이 그 개수입니다. 계산 결과에 바둑판무늬가 나타나면 이 모드가 섞인 것을 의심합니다.

엇갈린 격자는 물음을 바꿉니다. 칸의 벽을 지나는 속도는 그 벽의 양쪽 칸의 압력 차가 밉니다. 그래서 차분이 바로 이웃한 두 값을 쓰고, 그 결과는 두 점의 한가운데, 곧 속도가 놓인 바로 그 자리의 기울기입니다. 발산도 칸의 벽으로 나가는 양을 그대로 더한 것입니다. 값을 놓는 자리만 바꾸었는데 보이지 않는 압력이 상수만 남고, 간격이 $h$가 아니라 $\tfrac{h}{2}$인 가운데 차분이 되어 오차의 상한도 $4$분의 $1$이 됩니다.

$N$이 홀수이면 번갈아 놓은 부호가 한 바퀴 돌아 어긋나므로 (1)의 (ii)처럼 핵은 상수뿐입니다. 그렇다고 문제가 없어지지는 않습니다. (5)의 (ii)는 거의 번갈아 바뀌는 압력의 기울기가 격자를 아무리 잘게 해도 $\tfrac{\sqrt{n}}{2}$배를 넘지 않게 재어진다는 것을 말합니다. 실제로는 $N$에 비례해 커져야 할 양입니다.

:::figure{name="staggered-grid-and-checkerboard-pressure" alt="위에는 압력과 속도를 모두 점에 둔 격자와, 압력은 칸의 가운데에, 속도는 칸의 벽에 둔 격자가 있다. 가운데에는 코사인 곡선을 오르내리는 압력이, 아래에는 두 격자가 잰 기울기가 있다. 한 점에 모은 격자의 값은 매끄럽고 엇갈린 격자의 값은 크게 오르내린다."}
위의 두 격자에서 동그란 점은 압력을, 화살표는 속도의 성분을 두는 자리입니다($n = 2$). 아래는 $n = 1$이고 $N$이 짝수일 때 압력 $p(l) = \cos(hl) + c(-1)^l$의 기울기입니다. $c$를 바꾸면 압력이 출렁이지만 한 점에 모은 격자의 기울기(파랑 동그라미)는 전혀 움직이지 않습니다. 엇갈린 격자의 기울기(주황 네모)는 이 출렁임을 봅니다.
:::

## 증명

:::idea
핵은 식을 그대로 읽으면 나온다. (2)는 주기격자에서 합의 첨수를 옮기는 부분합이다. (3)은 유한차원 내적공간에서 한 사상의 핵과 수반사상의 상이 서로 직교 여공간이라는 사실이다. (5)는 파 하나에 차분을 쓰면 수 하나가 곱해진다는 것을 쓴다.
:::

:::hint
$\mathsf{G}^{\mathrm{c}}p = 0$은 모든 $l$과 $j$에서 $p(l + 2e_j) = p(l)$이라는 뜻이다. $N$이 홀수이면 두 칸씩 걸어 어디에 갈 수 있는가?
:::

:::hint
$\mathsf{D}$의 수반사상은 $-\mathsf{G}$이다. $V$를 $\mathsf{G}$의 상과 그 직교 여공간으로 나누어라.
:::

:::proof
**(1).** $\mathsf{G}p = 0$이면 모든 $l$, $j$에서 $p(l + e_j) = p(l)$이므로 $p$는 상수이다. $\mathsf{G}^{\mathrm{c}}p = 0$인 것은 모든 $l$, $j$에서 $p(l + 2e_j) = p(l)$인 것과 같다. $N$이 홀수이면 $N = 2r + 1$이고
$$
\begin{aligned}
p(l + e_j) &= p(l + e_j + 2re_j) \\
&= p(l + Ne_j) = p(l)
\end{aligned}
$$
이므로 $p$는 상수이다. $N$이 짝수라 하자. $p(l + 2e_j) = p(l)$이 모두 성립하는 것은 좌표마다 홀짝이 같은 두 점에서 $p$의 값이 같다는 것이다. $N$이 짝수이므로 좌표를 $N$만큼 옮겨도 홀짝이 바뀌지 않는다. 따라서 $2^n$가지 홀짝마다 값을 마음대로 정하면 $\mathcal{P}_N$의 원소가 되고, 그 전체는 $2^n$차원이다. 상수가 핵에 드는 것은 분명하다.

**(2).** $\mathcal{P}_N$의 함수를 한 좌표로 옮겨도 $Q_N$ 위의 합은 바뀌지 않는다. 그래서
$$
\begin{aligned}
&\sum_{l}\bigl(p(l + e_j) - p(l)\bigr)\overline{V_j(l)} \\
&\quad = \sum_{l}p(l)\overline{V_j(l - e_j)} \\
&\qquad - \sum_{l}p(l)\overline{V_j(l)} \\
&\quad = -\sum_{l}p(l)\overline{\bigl(V_j(l) - V_j(l - e_j)\bigr)}
\end{aligned}
$$
이다. $h^{n-1}$을 곱하고 $j$에 대해 더하면 첫 식이다. 둘째 식도 $p(l + e_j)$와 $p(l - e_j)$를 따로 옮기면 같다. 두 합성은 정의를 이어 쓰면 나온다.

**(3).** $\mathcal{P}_N$과 $\mathcal{P}_N^n$은 유한차원 [[complex-inner-product-space|복소 내적공간]]이다. (2)에 의해 $\mathsf{G}$의 수반사상은 $-\mathsf{D}$이다. [[kernel-and-range-of-complex-adjoint|복소 수반사상의 핵과 상]]의 (1)에 의해 $\mathsf{D}W = 0$인 $W$ 전체는 $\mathsf{G}$의 상 $S$의 직교 여공간이다. [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 (3)에 의해 $V = W + \mathsf{G}p$인 $W \in S^\perp$와 $\mathsf{G}p \in S$가 있고 둘은 하나로 정해진다. $\mathsf{G}p$가 정해지면 (1)의 (i)에 의해 $p$는 상수만큼 정해진다. $W$와 $\mathsf{G}p$는 직교하므로 $\lVert V \rVert_h^2 = \lVert W \rVert_h^2 + \lVert \mathsf{G}p \rVert_h^2$이다.

$V$가 실숫값이면 켤레를 취한 $V = \overline{W} + \mathsf{G}\overline{p}$도 같은 꼴의 분해이므로 $W = \overline{W}$이고, $p$ 대신 그 실수부를 써도 된다. 끝으로 같은 정리의 (3)을 $\mathsf{D}$에 쓰면 $\mathsf{D}$의 상은 $\mathsf{G}$의 핵, 곧 상수함수 전체의 직교 여공간이다.

**(4).** $g : \mathbb{R} \to \mathbb{R}$가 세 번 연속미분가능하고 $|g'''| \le M$이라 하자. $y > 0$이면 [[taylor-theorem|테일러 정리]]의 (4)에 의해 $g(c \pm y)$와 $g(c) \pm yg'(c) + \tfrac{y^2}{2}g''(c)$의 차는 각각 $\tfrac{My^3}{6}$ 이하이다. 두 식을 빼고 $2y$로 나누면
$$
\begin{aligned}
&\Bigl|\frac{g(c + y) - g(c - y)}{2y} - g'(c)\Bigr| \\
&\quad \le \frac{My^2}{6}
\end{aligned}
$$
이다. 엇갈린 격자에서는 $y = \tfrac{h}{2}$이다. $(\mathsf{G}p)_j(l)$에서는 $c$가 벽의 가운데이고, $(\mathsf{D}V)(l)$의 $j$번째 항에서는 칸의 가운데이다. 한 점에 모은 격자에서는 $y = h$이다.

**(5).** $\xi = h\mu$라 하자. $E_\mu(l + e_j) = \exp(i\xi_j)E_\mu(l)$이므로
$$
\begin{aligned}
(\mathsf{G}E_\mu)_j &= \frac{\exp(i\xi_j) - 1}{h}E_\mu, \\
(\mathsf{G}^{\mathrm{c}}E_\mu)_j &= \frac{i\sin\xi_j}{h}E_\mu
\end{aligned}
$$
이고 $|\exp(i\xi_j) - 1| = 2|\sin\tfrac{\xi_j}{2}|$이다.

(i) 폰 노이만 안정성 해석의 (1)에 의해 $E_\mu$들은 서로 직교하는 기저이므로 $p = \sum_\mu c_\mu E_\mu$로 쓴다. 합이 $0$이라는 것은 $c_0 = 0$이라는 뜻이다. $\mu \ne 0$이면 어떤 $j$에서 $1 \le \mu_j \le N - 1$이고 $\tfrac{\xi_j}{2} = \tfrac{\pi\mu_j}{N}$이므로
$$
\begin{aligned}
&\sum_{j=1}^{n}\frac{4}{h^2}\Bigl(\sin\frac{\xi_j}{2}\Bigr)^2 \ge \frac{4}{h^2}\Bigl(\sin\frac{\pi}{N}\Bigr)^2 \\
&\quad = \Bigl(\frac{N}{\pi}\sin\frac{\pi}{N}\Bigr)^2 \ge \Bigl(\frac{2}{\pi}\Bigr)^2
\end{aligned}
$$
이다. 마지막 부등식은 $0 \le t \le \tfrac{\pi}{2}$에서 사인의 그래프가 두 끝을 잇는 현 $\tfrac{2t}{\pi}$보다 아래로 가지 않는다는 것을 $t = \tfrac{\pi}{N}$에 쓴 것이다. $(\mathsf{G}E_\mu)_j$들도 $\mu$가 다르면 서로 직교하므로 $|c_\mu|^2\lVert E_\mu \rVert_h^2$을 곱해 더하면 $\lVert \mathsf{G}p \rVert_h \ge \tfrac{2}{\pi}\lVert p \rVert_h$이다.

(ii) 모든 $j$에서 $\xi_j = \pi - \tfrac{\pi}{N}$이므로 $\sin\xi_j = \sin\tfrac{\pi}{N}$이고 $\sin\tfrac{\xi_j}{2} = \cos\tfrac{\pi}{2N}$이다. 위의 식에 넣고 $\tfrac1h = \tfrac{N}{2\pi}$을 쓰면 두 등식이다. 부등식은 $\sin t \le t$에서 나온다.
:::

## 예시와 반례

:::example[평면의 네 무리]
$n = 2$이고 $N = 4$라 합시다. 한 점에 모은 격자에서 기울기가 $0$으로 재어지는 압력은 수 네 개 $a$, $b$, $c$, $d$로 정해집니다.

| | $l_1$ 짝수 | $l_1$ 홀수 |
|---|---|---|
| $l_2$ 홀수 | $c$ | $d$ |
| $l_2$ 짝수 | $a$ | $b$ |

$a = d = 1$, $b = c = -1$이면 바둑판무늬입니다. 엇갈린 격자에서는 이 무늬의 기울기의 모든 성분이 크기 $\tfrac{2}{h}$로 재어집니다. 이웃한 두 값의 차가 늘 $2$이기 때문입니다.
:::

:::example[홀수 격자에서 재어지는 기울기]
$n = 2$에서 (5)의 (ii)의 압력 $p = E_\mu$를 씁니다. 표의 수는 기울기의 노름을 $\lVert p \rVert_h$로 나눈 것이고 반올림했습니다.

| $N$ | 한 점에 모은 격자 | 엇갈린 격자 |
|---|---|---|
| $7$ | $0.684$ | $3.07$ |
| $15$ | $0.702$ | $6.72$ |
| $31$ | $0.706$ | $13.9$ |

왼쪽 열은 $\tfrac{\sqrt2}{2} = 0.707\ldots$에 다가가고 오른쪽 열은 $N$에 비례해 커집니다. 한 방향으로 가장 천천히 변하는 압력 $\exp(ihl_1)$에서는 두 격자의 값이 $N = 31$일 때 각각 $0.993$과 $0.998$입니다. 한 점에 모은 격자는 가장 거친 압력을 가장 부드러운 압력보다도 완만하다고 읽는 셈입니다.
:::

:::counterexample[한 점에 모은 격자에서 발산이 0 인 속도]
$N$이 짝수이고 $V_1(l) = (-1)^{l_1}$, 나머지 성분은 $0$이라 합시다. $V_1(l + e_1) = V_1(l - e_1)$이므로 $\mathsf{D}^{\mathrm{c}}V = 0$입니다. 그러나 이 속도는 이웃한 점마다 방향이 뒤집힙니다. 같은 수를 엇갈린 격자의 벽에 놓으면 $(\mathsf{D}V)(l) = \tfrac{2}{h}(-1)^{l_1}$이라, 칸마다 들어오기만 하거나 나가기만 하는 것이 그대로 드러납니다. 보이지 않는 압력과 보이지 않는 발산은 (2)의 수반 관계로 이어진 한 가지 현상입니다.
:::

:::remark[벽이 있을 때]
영역의 경계를 칸의 벽에 맞추면 벽을 뚫는 속도 성분이 바로 그 벽에 놓입니다. 점착 조건은 그 값을 $0$으로 두는 것으로 들어가고, 벽에서 압력의 값을 따로 정할 필요가 없습니다. 벽을 따라가는 성분은 벽에서 반 칸 떨어져 있으므로, 벽 너머에 가상의 값을 하나 두어 두 값의 평균이 벽의 속도가 되게 합니다. 이 항목의 정리는 주기격자에 대한 것이고, 벽이 있는 격자에서는 (2)의 부분합에서 경계의 항이 없어지는지를 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$n = 1$이고 $N = 2$일 때 $\mathsf{G}^{\mathrm{c}}$는 무엇인가? (1)의 (iii)과 맞는가?]
$l + 1$과 $l - 1$은 $2$만큼 차이 나므로 $p(l + 1) = p(l - 1)$이고 $\mathsf{G}^{\mathrm{c}} = 0$입니다. 핵은 $\mathcal{P}_2$ 전체이고 $2$차원입니다. $2^n = 2$와 맞습니다.
:::

:::check[엇갈린 격자에서 $\mathsf{D}V = q$를 풀려고 한다. $q$가 모든 칸에서 $1$이면 답이 있는가?]
없습니다. (3)에 의해 $q$의 합이 $0$이어야 하는데 $N^n$입니다. 주기격자에는 바깥이 없으므로 모든 칸에서 동시에 흘러나올 수 없습니다.
:::
