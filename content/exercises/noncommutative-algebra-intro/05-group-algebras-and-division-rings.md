---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[원소가 세 개인 순환군의 군대수에서 역원 찾기]
$G$가 $g$가 생성하는 원소 $3$개의 순환군이고 $e$가 그 항등원이며 $k$가 체라 하자. [[group-algebra|군대수]] $k[G]$를 생각한다.

1. 곱 $(e + g)(e - g + g^2)$을 구하고, $e + g$가 $k[G]$의 가역원일 조건을 $k$의 표수로 나타내라. 가역원일 때 역원을 적어라.
2. $k = \mathbb{Z}_2$일 때 $k[G]$의 원소 $8$개 가운데 가역원을 모두 찾아라.
3. $k = \mathbb{Z}_2$일 때 $\varepsilon(x) \ne 0$이지만 가역원이 아닌 $x \in k[G]$를 하나 들고, 이것이 [[group-algebra-of-a-p-group|p-군의 군대수]]의 (4)에 어긋나지 않는 까닭을 말하여라.
:::

:::solution
$N = e + g + g^2$으로 쓴다. $G$가 아벨군이므로 군대수의 (1)의 (iii)에 의해 $k[G]$는 가환환이다.

**1.** $g^3 = e$이므로
$$
\begin{aligned}
&(e + g)(e - g + g^2) \\
&\quad = e - g + g^2 + g - g^2 + g^3 \\
&\quad = 2e
\end{aligned}
$$
이다. $\operatorname{char} k \ne 2$이면 $2 \ne 0$이므로 $e + g$는 가역원이고 역원은 $\tfrac{1}{2}(e - g + g^2)$이다. $\operatorname{char} k = 2$이면 군대수의 (6)의 (iii)에 의해 $(e + g)N = \varepsilon(e + g)N = 2N = 0$이다. $N \ne 0$이므로 $e + g$는 가역원이 아니다. 따라서 $e + g$가 가역원인 것은 정확히 $\operatorname{char} k \ne 2$일 때이다.

**2.** 가역원은 $e$, $g$, $g^2$의 셋이다. 이 셋은 $G$의 원소이므로 가역원이다. 나머지가 가역원이 아님을 보이자. $\varepsilon(x) = 0$이면 $xN = \varepsilon(x)N = 0$이고 $N \ne 0$이므로 $x$는 가역원이 아니다. $\varepsilon(x) = 1$인 것은 계수 가운데 $1$이 홀수 개인 원소, 곧 $e$, $g$, $g^2$, $N$이다. $N$은 1에 의해 $(e + g)N = 0$이고 $e + g \ne 0$이므로 가역원이 아니다.

**3.** $x = N$이면 $\varepsilon(N) = 3 \cdot 1 = 1 \ne 0$이지만 2에 의해 가역원이 아니다. p-군의 군대수의 (4)는 $G$가 $p$-군이고 $k$의 표수가 같은 $p$일 때의 진술이다. 여기서는 표수가 $2$이고 $|G| = 3$이어서 $G$가 $2$-군이 아니므로 그 가정이 성립하지 않는다.
:::

:::exercise[원소가 네 개인 두 군의 실 군대수]
$C$는 $g$가 생성하는 원소 $4$개의 순환군이고, $V = \{e, a, b, ab\}$는 $a^2 = b^2 = e$, $ab = ba$인 원소 $4$개의 군이다.

1. $\mathbb{R}$-대수로서 $\mathbb{R}[C] \cong \mathbb{R} \times \mathbb{R} \times \mathbb{C}$임을 보여라.
2. $\mathbb{R}$-대수로서 $\mathbb{R}[V] \cong \mathbb{R}^4$임을 보여라.
3. $\mathbb{R}[C]$와 $\mathbb{R}[V]$는 환으로 동형인가? $\mathbb{C}[C]$와 $\mathbb{C}[V]$는 어떤가?
:::

:::solution
두 군대수에서 체로 가는 전사 준동형을 모아 [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (3)의 (ii)를 쓴다. 체는 단순환이므로, 전사 준동형들의 핵이 어느 둘도 같지 않으면 이들을 성분으로 하는 준동형은 직곱으로 가는 전사이다.

**1.** $\mathbb{R}^{\times}$의 $1$과 $-1$, $\mathbb{C}^{\times}$의 $i$는 네제곱이 $1$이다. 그래서 $g^m$을 차례로 $1$, $(-1)^m$, $i^m$으로 보내는 함수는 $m$을 고르는 방법에 상관없이 정해지고 군 준동형이다. [[group-algebra|군대수]]의 (2)에 의해 이것은 $\mathbb{R}$-대수 준동형 $\theta_1, \theta_2 : \mathbb{R}[C] \to \mathbb{R}$과 $\theta_3 : \mathbb{R}[C] \to \mathbb{C}$로 확장된다. $\theta_1$과 $\theta_2$는 상수를 모두 값으로 가지므로 전사이고, $\theta_3(se + tg) = s + ti$이므로 $\theta_3$도 전사이다.

$g - e$는 $\operatorname{Ker} \theta_1$에 속하지만, $\theta_2(g - e) = -2$이고 $\theta_3(g - e) = i - 1$이므로 $\operatorname{Ker} \theta_2$와 $\operatorname{Ker} \theta_3$에는 속하지 않는다. $g + e$는 $\operatorname{Ker} \theta_2$에 속하지만, $\theta_3(g + e) = i + 1$이므로 $\operatorname{Ker} \theta_3$에는 속하지 않는다. 따라서 세 핵은 어느 둘도 같지 않고, $\mathbb{R}$-대수 준동형 $\mathbb{R}[C] \to \mathbb{R} \times \mathbb{R} \times \mathbb{C}$는 전사이다. 양쪽은 모두 $4$차원이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 이것은 동형사상이다.

**2.** $\alpha, \beta \in \{1, -1\}$이라 하자. $V$의 원소는 $m, n \in \{0, 1\}$에 대하여 $a^mb^n$으로 정확히 한 가지로 쓰인다. $a^2 = b^2 = e$, $ab = ba$이고 $\alpha^2 = \beta^2 = 1$이므로, $a^mb^n$을 $\alpha^m\beta^n$으로 보내는 함수는 군 준동형 $V \to \mathbb{R}^{\times}$이다. 이것이 정하는 $\mathbb{R}$-대수 준동형을 $\theta_{\alpha, \beta} : \mathbb{R}[V] \to \mathbb{R}$이라 하자. 이것은 전사이다.

$\theta_{\alpha, \beta}$의 핵은 $a - \alpha e$와 $b - \beta e$를 품는다. $\alpha' \ne \alpha$이면 $\theta_{\alpha', \beta'}(a - \alpha e) = \alpha' - \alpha \ne 0$이고, $\beta' \ne \beta$이면 $\theta_{\alpha', \beta'}(b - \beta e) \ne 0$이다. 따라서 네 핵은 어느 둘도 같지 않고, 네 준동형을 성분으로 하는 준동형 $\mathbb{R}[V] \to \mathbb{R}^4$는 전사이다. 양쪽이 모두 $4$차원이므로 동형사상이다.

**3.** $\mathbb{R}[C]$와 $\mathbb{R}[V]$는 환으로도 동형이 아니다. 앞의 것은 체 셋의 직곱과, 뒤의 것은 체 넷의 직곱과 동형이다. 체는 그 위의 $1 \times 1$ 행렬환과 같으므로, [[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (2)에 의해 한 환이 두 가지로 쓰일 수는 없다.

$\mathbb{C}[C]$와 $\mathbb{C}[V]$는 동형이다. 두 군이 아벨군이므로 두 군대수는 $4$차원인 가환환이고, [[maschke-theorem-for-group-algebras|군대수의 마슈케 정리]]의 (1)에 의해 반단순 대수이다. [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (5)의 (ii)에 의해 둘 다 $\mathbb{C}^4$와 동형이다.
:::

:::exercise[표수 2 에서 가역원의 군 견주기]
$k = \mathbb{Z}_2$라 하고, $C$는 $g$가 생성하는 원소 $4$개의 순환군, $V$는 원소가 $4$개이고 모든 원소의 제곱이 항등원 $e$인 군이라 하자. $V$는 아벨군이다.

1. $k[C]^{\times}$와 $k[V]^{\times}$는 각각 원소가 몇 개인가?
2. $x \in k[V]^{\times}$이면 $x^2 = e$임을 보여라.
3. $k[C]^{\times}$에서 $x^2 = e$인 원소의 개수를 구하고, $k[C]^{\times}$가 순환군이 아님을 보여라.
:::

:::solution
$|C| = |V| = 4$이므로 두 군은 $2$-군이고 $\operatorname{char} k = 2$이다. 따라서 [[group-algebra-of-a-p-group|p-군의 군대수]]의 (4)를 쓸 수 있다.

**1.** 가역원은 정확히 $\varepsilon(x) \ne 0$인 $x$, 곧 $\varepsilon(x) = 1$인 $x$이다. $\varepsilon$은 원소가 $16$개인 벡터공간에서 $k$로 가는 전사 선형사상이고, $e$를 더하는 함수는 $\varepsilon(x) = 0$인 원소 전체와 $\varepsilon(x) = 1$인 원소 전체 사이의 전단사이다. 그러므로 두 경우 모두 가역원은 $8$개이다.

**2.** $x = \sum_{h \in V} a_h h$라 하자. $k[V]$는 [[group-algebra|군대수]]의 (1)의 (iii)에 의해 가환환이고 $2 = 0$이므로, 제곱을 전개하면 서로 다른 두 항의 곱은 두 번씩 나와 사라진다. $h^2 = e$이고 $a_h \in \mathbb{Z}_2$에서 $a_h^2 = a_h$이므로
$$
\begin{aligned}
x^2 &= \sum_{h \in V} a_h^2 h^2 \\
&= \Bigl(\sum_{h \in V} a_h\Bigr)e = \varepsilon(x)e
\end{aligned}
$$
이다. $x$가 가역원이면 $\varepsilon(x) = 1$이므로 $x^2 = e$이다.

**3.** $x = a_0e + a_1g + a_2g^2 + a_3g^3$이라 하자. 2와 같은 까닭으로 서로 다른 두 항의 곱은 사라지고, $g^4 = e$, $g^6 = g^2$이므로
$$
x^2 = (a_0 + a_2)e + (a_1 + a_3)g^2
$$
이다. $x$가 가역원이면 $a_0 + a_1 + a_2 + a_3 = 1$이므로 $a_0 + a_2$와 $a_1 + a_3$ 가운데 정확히 하나가 $1$이다. $x^2 = e$인 것은 $a_0 + a_2 = 1$, $a_1 + a_3 = 0$일 때이고, 이런 $(a_0, a_1, a_2, a_3)$은 $2 \cdot 2 = 4$개이다. 나머지 가역원 $4$개는 $x^2 = g^2$이다.

어느 경우에도 $x^4 = e$이다. $k[C]^{\times}$가 순환군이면 한 원소 $x$의 거듭제곱 전체가 $8$개의 원소를 이루어야 하는데, $x^4 = e$이면 $x$의 거듭제곱은 $e, x, x^2, x^3$뿐이므로 많아야 $4$개이다. 따라서 순환군이 아니다.

$C$는 순환군이지만 $k[C]$의 가역원의 군은 순환군이 아니다. 또 $k[V]^{\times}$에는 제곱이 $e$인 원소가 $8$개, $k[C]^{\times}$에는 $4$개이므로 두 가역원의 군은 동형이 아니다.
:::

:::exercise[원소의 개수만으로 가환임을 알 수 있는 반단순환]
$n \ge 2$가 정수라 하자.

1. 다음 두 조건이 동치임을 보여라. (가) 원소가 $n$개인 모든 [[semisimple-ring|반단순환]]은 가환환이다. (나) $p^4 \mid n$인 소수 $p$가 없다.
2. 원소가 $8$개이고 가환환이 아닌, 단위원 $1 \ne 0$을 갖는 환을 하나 들어라. 1에 의해 이 환에 대하여 무엇을 알 수 있는가?
:::

:::solution
**1.** (나)를 가정하고 $R$이 원소가 $n$개인 반단순환이라 하자. [[finite-and-real-semisimple-algebras|유한 반단순환과 실 반단순 대수]]의 (1)에 의해 유한체 $F_1, \dots, F_r$과 자연수 $n_1, \dots, n_r$이 있어 $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(F_i)$이고 $n = \prod_{i=1}^{r} |F_i|^{n_i^2}$이다. [[order-of-a-finite-field|유한체의 원소 개수]]의 (3)에 의해 $|F_i| = p_i^{m_i}$인 소수 $p_i$와 자연수 $m_i$가 있다. $n_i \ge 2$인 $i$가 있으면 $m_in_i^2 \ge 4$이므로 $p_i^4 \mid n$이 되어 (나)에 어긋난다. 따라서 모든 $n_i = 1$이고, $R$은 체들의 직곱과 동형이므로 가환환이다.

거꾸로 $p^4 \mid n$인 소수 $p$가 있다고 하고 $n = p^4m$이라 하자. $m = 1$이면 $R = M_{2 \times 2}(\mathbb{Z}_p)$로 둔다. $m \ge 2$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $m = q_1 \cdots q_l$인 소수 $q_1, \dots, q_l$이 있고,
$$
\begin{aligned}
R = {}&M_{2 \times 2}(\mathbb{Z}_p) \\
&\times \mathbb{Z}_{q_1} \times \cdots \times \mathbb{Z}_{q_l}
\end{aligned}
$$
로 둔다. 유한 반단순환과 실 반단순 대수의 (1)에 의해 $R$은 반단순환이고, 원소는 $p^4m = n$개이다. $E_{1,2}E_{2,1} = E_{1,1}$이고 $E_{2,1}E_{1,2} = E_{2,2}$이므로, 첫 성분이 $E_{1,2}$, $E_{2,1}$이고 나머지 성분이 $0$인 두 원소는 교환하지 않는다. 따라서 $R$은 가환환이 아니고 (가)는 거짓이다.

**2.** $\mathbb{Z}_2$ 위의 $2 \times 2$ 위삼각행렬 전체의 환 $\mathcal{T}_2$는 성분 세 개를 마음대로 정할 수 있으므로 원소가 $8$개이다. $E_{1,1}E_{1,2} = E_{1,2}$이고 $E_{1,2}E_{1,1} = O$이므로 가환환이 아니다. $8$을 나누는 소수는 $2$뿐이고 $2^4 = 16$은 $8$을 나누지 않으므로, 1에 의해 $\mathcal{T}_2$는 반단순환이 아니다. 이것은 [[jacobson-radical-examples|근기의 예]]의 (1)의 (iv)와 맞는다.
:::

:::exercise[실수 위의 나눗셈대수에서 이차방정식의 해의 수]
$D$가 $\mathbb{R}$ 위의 나눗셈대수이고, 모든 $a \in D$마다 $f(a) = 0$이며 영다항식이 아닌 $f \in \mathbb{R}[X]$가 있다고 하자. $D$의 곱셈은 가환이 아니라고 한다. $b, c \in \mathbb{R}$에 대하여 $D$에서 방정식
$$
a^2 + ba + c = 0
$$
을 생각하고 $\Delta = b^2 - 4c$로 둔다.

1. $\Delta > 0$이면 해가 정확히 $2$개, $\Delta = 0$이면 정확히 $1$개임을 보여라.
2. $\Delta < 0$이면 해가 무한히 많음을 보여라.
3. $D$가 가환이면 2는 어떻게 바뀌는가?
:::

:::solution
[[frobenius-theorem-on-real-division-algebras|실수 위의 나눗셈대수에 관한 프로베니우스 정리]]의 (1)의 부분공간 $V = \{v \in D : v^2 \in \mathbb{R},\ v^2 \le 0\}$과 그 위의 내적을 쓴다. 그 (1)의 (i)에 의해 $a = \alpha + v$($\alpha \in \mathbb{R}$, $v \in V$)로 정확히 한 가지로 쓰인다. 대입하면
$$
\begin{aligned}
&a^2 + ba + c \\
&\quad = (\alpha^2 + v^2 + b\alpha + c) \\
&\qquad + (2\alpha + b)v
\end{aligned}
$$
이다. 첫 괄호는 실수이고 $(2\alpha + b)v \in V$이다. $0$을 실수와 $V$의 원소의 합으로 쓰는 방법은 $0 + 0$뿐이므로, $a$가 해인 것은 정확히
$$
\begin{gathered}
\alpha^2 + v^2 + b\alpha + c = 0, \\
(2\alpha + b)v = 0
\end{gathered}
$$
이 모두 성립할 때이다.

$v = 0$인 해는 정확히 $\alpha^2 + b\alpha + c = 0$인 실수 $\alpha$이고, $\Delta > 0$, $\Delta = 0$, $\Delta < 0$에 따라 $2$개, $1$개, $0$개이다. $v \ne 0$인 해에서는 $\alpha = -b/2$이고, 이것을 첫 식에 넣으면 $v^2 = b^2/4 - c = \Delta/4$이다. 거꾸로 $v \in V$가 $0$이 아니고 $v^2 = \Delta/4$이면 $-b/2 + v$는 해이다.

**1.** $v \ne 0$이면 $D$가 나눗셈환이므로 $v^2 \ne 0$이고, $V$의 정의에 의해 $v^2 < 0$이다. 따라서 $\Delta \ge 0$이면 $v \ne 0$인 해가 없고, 해는 $v = 0$인 것뿐이다.

**2.** $\Delta < 0$이라 하자. 프로베니우스 정리의 (3)에 의해 $D \cong \mathbf{H}$이므로 $D = \mathbf{H}$로 두어도 된다. $s^2 + t^2 = 1$인 실수 $s$, $t$마다 $v = \tfrac{1}{2}\sqrt{-\Delta}\,(s\mathbf{i} + t\mathbf{j})$로 두면 [[quaternion|사원수]]의 (4)에 의해 $v^2 = \tfrac{1}{4}\Delta(s^2 + t^2) = \Delta/4$이다. 이런 $(s, t)$는 $-1 \le s \le 1$인 $s$마다 $t = \sqrt{1 - s^2}$으로 하나씩 있으므로 무한히 많고, $\mathbf{i}$와 $\mathbf{j}$가 일차독립이므로 서로 다른 $(s, t)$는 서로 다른 $v$를 준다. 따라서 해는 무한히 많다.

**3.** $D$가 가환이면 프로베니우스 정리의 (3)에 의해 $D \cong \mathbb{R}$이거나 $D \cong \mathbb{C}$이다. $\Delta < 0$일 때 $\mathbb{R}$에는 해가 없고, $\mathbb{C}$에는 $\tfrac{1}{2}(-b \pm i\sqrt{-\Delta})$의 정확히 $2$개가 있다. 어느 경우에도 해는 유한 개이므로 2의 결론은 성립하지 않는다. 체에서는 이차방정식의 해가 많아야 $2$개라는 사실이 곱셈의 교환법칙에 기댄다는 것을 알 수 있다.
:::

:::exercise[제곱이 항등원인 원소들이 생성하는 군]
$G$가 유한군이고 $e$가 그 항등원이며, $G$의 모든 원소가 $s^2 = e$인 원소 $s$ 유한 개의 곱이라 하자(빈 곱은 $e$이다). $\mathbb{R}[G] \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$가 [[finite-and-real-semisimple-algebras|유한 반단순환과 실 반단순 대수]]의 (5)의 분해라 하자.

1. $n_i = 1$이면 $D_i = \mathbb{R}$임을 보여라.
2. 1과 차원만으로 $\mathbb{R}[S_3]$의 분해를 구하여라.
3. $G$에 관한 가정을 빼면 1이 거짓임을 보여라.
:::

:::solution
**1.** $n_i = 1$이라 하고, 동형사상의 $i$번째 성분이 주는 $\mathbb{R}$-대수 준동형을 $\psi : \mathbb{R}[G] \to D_i$라 하자. $\psi$는 전사이다. $s^2 = e$이면 $\psi(s)^2 = 1$이므로
$$
(\psi(s) - 1)(\psi(s) + 1) = 0
$$
이고, $D_i$는 나눗셈환이므로 $\psi(s)$는 $1$이나 $-1$이다. $G$의 모든 원소는 이런 $s$의 곱이므로 모든 $g \in G$에서 $\psi(g) \in \{1, -1\}$이다. 따라서 $\psi\bigl(\sum_{g \in G} a_g g\bigr) = \sum_{g \in G} a_g\psi(g) \in \mathbb{R}$이고, $\psi$가 전사이므로 $D_i = \mathbb{R}$이다.

**2.** [[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)에 의해 $S_3$의 모든 원소는 호환의 곱이고 호환의 제곱은 항등원이므로 1을 쓸 수 있다. $S_3$은 아벨군이 아니므로 [[group-algebra|군대수]]의 (1)의 (iii)에 의해 $\mathbb{R}[S_3]$은 가환환이 아니다. 모든 $n_i = 1$이면 1에 의해 $\mathbb{R}[S_3] \cong \mathbb{R}^r$이 되어 가환환이므로, $n_j \ge 2$인 $j$가 있다.

유한 반단순환과 실 반단순 대수의 (5)에 의해 $\sum_{i=1}^{r} n_i^2 \dim_{\mathbb{R}} D_i = 6$이고, $n_i = 1$, $D_i = \mathbb{R}$인 $i$가 적어도 하나 있다. 그러므로 $n_j^2 \dim_{\mathbb{R}} D_j \le 5$이고, $n_j \ge 2$이므로 $n_j = 2$, $D_j = \mathbb{R}$이다. 남은 인자들의 차원의 합은 $2$이므로 그 크기는 모두 $1$이고, 1에 의해 그 나눗셈대수는 모두 $\mathbb{R}$이다. 따라서
$$
\mathbb{R}[S_3] \cong \mathbb{R} \times \mathbb{R} \times M_{2 \times 2}(\mathbb{R})
$$
이다. [[group-algebra-examples|작은 군대수의 분해]]의 (2)의 (ii)에서 $k = \mathbb{R}$로 둔 것과 같다.

**3.** 작은 군대수의 분해의 (3)에 의해 $\mathbb{R}[Q_8] \cong \mathbb{R}^4 \times \mathbf{H}$이다. 여기에는 $n_i = 1$이고 $D_i = \mathbf{H}$인 인자가 있다. 1에 의해 $Q_8$의 원소가 모두 제곱이 항등원인 원소의 곱일 수는 없다. 실제로 [[quaternion|사원수]]의 (7)에 의해 $Q_8$은 $\{\pm\mathbf{1}, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}$와 동형이고, 이 가운데 제곱이 $\mathbf{1}$인 것은 $\pm\mathbf{1}$뿐이다.
:::

:::exercise[정규 p-부분군과 근기]
$p$가 소수이고 $k$가 표수 $p$인 체이며 $G$가 유한군이라 하자. $H$가 $G$의 정규부분군이고 [[p-group|p-군]]이라 하자.

1. $\pi(g) = gH$인 전사 $k$-대수 준동형 $\pi : k[G] \to k[G/H]$가 있음을 보이고 $\dim_k \operatorname{Ker} \pi$를 구하여라.
2. $\operatorname{Ker} \pi \subseteq \operatorname{Jac}(k[G])$임을 보여라.
3. $p = 3$이고 $G = S_3$일 때 $\operatorname{Jac}(k[S_3])$의 차원과 $k[S_3]/\operatorname{Jac}(k[S_3])$을 구하여라.
:::

:::solution
**1.** $g$를 $gH$로 보내는 함수는 군 준동형 $G \to G/H$이고, [[group-algebra|군대수]]의 (1)의 (ii)에 의해 $G/H$의 원소는 $k[G/H]$의 가역원이다. 군대수의 (2)에 의해 문제의 $\pi$가 있다. $G/H$의 원소가 모두 $\pi$의 값이므로 $\pi$는 전사이다. 따라서
$$
\begin{aligned}
\dim_k \operatorname{Ker} \pi &= \dim_k k[G] \\
&\quad - \dim_k k[G/H] \\
&= |G| - |G/H|
\end{aligned}
$$
이다.

**2.** $S$가 단순 왼쪽 $k[G]$-가군이라 하자. 스칼라를 $k[H]$로 제한하면 $S$는 $\{0\}$이 아닌 왼쪽 $k[H]$-가군이므로, [[group-algebra-of-a-p-group|p-군의 군대수]]의 (1)에 의해
$$
\begin{aligned}
S' = \{v \in S :{}& hv = v \\
& (\text{모든 } h \in H)\}
\end{aligned}
$$
는 $\{0\}$이 아니다. $S'$은 부분공간이다. $v \in S'$, $g \in G$, $h \in H$이면 $H$가 정규부분군이므로 $g^{-1}hg \in H$이고
$$
h(gv) = g\bigl((g^{-1}hg)v\bigr) = gv
$$
이다. 곧 $gv \in S'$이다. 군대수의 (3)의 (ii)에 의해 $S'$은 부분가군이고, $S$가 단순가군이므로 $S' = S$이다. 그러므로 $H$의 모든 원소는 $S$의 모든 원소를 고정한다.

$x = \sum_{g \in G} a_g g \in \operatorname{Ker} \pi$라 하자. $\pi(x)$에서 잉여류 $c \in G/H$의 계수는 $\sum_{g \in c} a_g$이므로 이 합은 모두 $0$이다. $c$의 원소 $g_c$를 하나씩 정하면 $g \in c$는 $h \in H$에 대하여 $g = g_ch$이고, $v \in S$에서 $gv = g_c(hv) = g_cv$이다. 따라서
$$
xv = \sum_{c \in G/H} \Bigl(\sum_{g \in c} a_g\Bigr) g_cv = 0
$$
이다. $x$는 모든 단순 왼쪽 $k[G]$-가군에 $0$으로 작용하므로, [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (1)의 (iii)에 의해 $x \in \operatorname{Jac}(k[G])$이다.

**3.** 길이 $3$인 순환치환 $\sigma$가 생성하는 부분군 $H = \{e, \sigma, \sigma^2\}$은 원소가 $3$개이고 지표가 $2$이므로 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 정규부분군이다. $S_3/H$는 원소가 $2$개인 군이다. $k$의 표수 $3$은 $2$를 나누지 않으므로 [[maschke-theorem-for-group-algebras|군대수의 마슈케 정리]]의 (1)에 의해 $k[S_3/H]$는 반단순 대수이고, 그 근기는 $\{0\}$이다. [[radical-of-quotients-and-matrix-rings|몫환, 직곱, 행렬환의 근기]]의 (1)의 (i)에 의해 $\pi(\operatorname{Jac}(k[S_3])) \subseteq \{0\}$이므로 $\operatorname{Jac}(k[S_3]) \subseteq \operatorname{Ker} \pi$이다. 2와 합치면
$$
\operatorname{Jac}(k[S_3]) = \operatorname{Ker} \pi
$$
이고 차원은 1에 의해 $6 - 2 = 4$이다.

$k[S_3]/\operatorname{Jac}(k[S_3]) \cong k[S_3/H]$이다. $S_3/H$의 항등원을 $e$, 다른 원소를 $t$라 하면 $t$를 $1$과 $-1$로 보내는 두 $k$-대수 준동형 $k[S_3/H] \to k$가 있다. $xe + yt$는 이 둘로 $x + y$와 $x - y$로 가고, $2 \ne 0$이므로 두 값이 모두 $0$이면 $x = y = 0$이다. 따라서 두 준동형을 성분으로 하는 $k[S_3/H] \to k \times k$는 단사이고, 양쪽이 $2$차원이므로 동형사상이다. 곧
$$
k[S_3]/\operatorname{Jac}(k[S_3]) \cong k \times k
$$
이다. [[group-algebra-examples|작은 군대수의 분해]]의 (2)의 (iii)에서 표수가 $2$인 경우의 근기는 $1$차원이다. 표수가 $3$이면 근기가 $4$차원으로 커지고 몫에서 $2 \times 2$ 행렬환이 사라진다.
:::
