---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[$\mathbb{Z}_4$로 가는 준동형의 핵의 자유 기저]
$x \ne y$이고 $F = F(\{x, y\})$라 하자. $f(x) = [1]$, $f(y) = [2]$인 준동형 $f : F \to (\mathbb{Z}_4, +)$의 핵을 $H$라 하자.

1. $T = \{\varepsilon, x, x^2, x^3\}$은 $H$의 슈라이어 대표계임을 보여라.
2. $T$가 주는 $H$의 자유 기저를 구하라.
3. $y^2$과 $xyx$가 $H$의 원소임을 보이고, 2의 자유 기저의 원소와 그 역원의 곱으로 써라.
:::

:::solution
**1.** $a, b \in F$에 대하여 $aH = bH$인 것은 정확히 $a^{-1}b \in H$일 때, 곧 $f(a) = f(b)$일 때이다([[left-coset|잉여류]]의 (3)). $f(\varepsilon)$, $f(x)$, $f(x^2)$, $f(x^3)$은 차례로 $[0]$, $[1]$, $[2]$, $[3]$이고 이것이 $\mathbb{Z}_4$의 원소 전부이므로, 왼쪽 잉여류마다 $T$의 원소가 정확히 하나씩 있다. $x^3$의 뒷부분은 $\varepsilon$, $x$, $x^2$, $x^3$이고 다른 원소의 뒷부분도 이 가운데 있으므로 $T$는 뒷부분에 닫혀 있다. 따라서 $T$는 [[schreier-transversal|슈라이어 대표계]]이다.

**2.** $\operatorname{rep}_T(g)$는 $f(g) = [k]$, $0 \le k \le 3$일 때 $x^k$이다. $\gamma(s, t) = \operatorname{rep}_T(st)^{-1}st$를 여덟 쌍에서 계산한다. $(x, \varepsilon)$, $(x, x)$, $(x, x^2)$은 $st \in T$이므로 자명한 쌍이고, 나머지 다섯은 다음과 같다.
$$
\begin{array}{c|c|c}
(s, t) & f(st) & \gamma(s, t) \\ \hline
(x, x^3) & [0] & x^4 \\
(y, \varepsilon) & [2] & x^{-2}y \\
(y, x) & [3] & x^{-3}yx \\
(y, x^2) & [0] & yx^2 \\
(y, x^3) & [1] & x^{-1}yx^3
\end{array}
$$
[[nielsen-schreier-theorem|닐센–슈라이어 정리]]의 (1)에 의해
$$
\begin{aligned}
\{&x^4,\ x^{-2}y,\ x^{-3}yx, \\
&yx^2,\ x^{-1}yx^3\}
\end{aligned}
$$
은 $H$의 자유 기저이다. 원소가 $5$개이고, 이것은 [[schreier-index-formula|슈라이어 지표 공식]]의 (1)의 $1 + 4 \cdot (2 - 1) = 5$와 맞는다.

**3.** $f(y^2) = [4] = [0]$이고 $f(xyx) = [1 + 2 + 1] = [0]$이므로 둘 다 $H$의 원소이다.
$$
\begin{aligned}
y^2 &= (yx^2)(x^{-2}y), \\
xyx &= (x^4)(x^{-3}yx)
\end{aligned}
$$
:::

:::exercise[$S_3$으로 가는 전사 준동형의 핵의 랭크]
$x \ne y$이고 $F = F(\{x, y\})$이며 $\theta : F \to S_3$이 전사인 준동형이라 하자. $N = \operatorname{Ker} \theta$, $K = \{g \in F : \theta(g) \in A_3\}$, $C = \{g \in F : \theta(g)(1) = 1\}$로 둔다.

1. $L$이 $S_3$의 부분군이고 $M = \{g \in F : \theta(g) \in L\}$이면 $[F : M] = [S_3 : L]$임을 보여라.
2. $N$, $K$, $C$의 랭크를 구하라.
3. $N$을 $K$의 부분군으로 보고 구한 랭크와 $C$의 부분군으로 보고 구한 랭크가 2의 값과 같은지 확인하라.
:::

:::solution
**1.** [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (5)에 의해 $M$은 $F$의 부분군이다. $a, b \in F$에 대하여 $a^{-1}b \in M$인 것은 정확히 $\theta(a)^{-1}\theta(b) \in L$일 때이므로, [[left-coset|잉여류]]의 (3)에 의해 $aM = bM$인 것은 정확히 $\theta(a)L = \theta(b)L$일 때이다. 따라서 $aM$을 $\theta(a)L$로 보내는 함수 $F/M \to S_3/L$이 잘 정해지고 단사이다. $\theta$가 전사이므로 이 함수도 전사이다. 곧 두 지표는 같다.

**2.** $N$, $K$, $C$는 차례로 $L = \{i\}$, $L = A_3$, $L = \{\sigma \in S_3 : \sigma(1) = 1\}$로 둔 것이다. 이 세 부분군의 원소는 $1$개, $3$개, $2$개이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)과 1에 의해 $F$에서의 지표는 $6$, $2$, $3$이다. $F$의 랭크는 $2$이므로 [[schreier-index-formula|슈라이어 지표 공식]]의 (1)에 의해 지표가 $m$인 부분군의 랭크는 $1 + m$이다. 따라서 랭크는 $N$이 $7$, $K$가 $3$, $C$가 $4$이다.

**3.** $\theta$를 $K$로 제한하고 공역을 $A_3$으로 선언한 준동형은 전사이고 핵이 $N$이다. 1의 논법을 $K \to A_3$과 $L = \{i\}$에 쓰면 $[K : N] = 3$이다. $K$는 랭크가 $3$인 자유군이므로 지표 공식은 $1 + 3 \cdot (3 - 1) = 7$을 준다. 마찬가지로 $C$에서 원소가 $2$개인 군 $\{\sigma \in S_3 : \sigma(1) = 1\}$로 가는 전사 준동형에서 $[C : N] = 2$이고, $C$의 랭크는 $4$이므로 $1 + 2 \cdot (4 - 1) = 7$이다. 모두 2의 값과 같다.
:::

:::exercise[랭크로 지표와 중간 부분군 알아내기]
$G$가 랭크가 $4$인 자유군이고 $H$가 지표가 유한한 $G$의 부분군이며 $H$의 랭크가 $19$라 하자.

1. $[G : H]$를 구하라.
2. $K$가 $H \subseteq K$인 $G$의 부분군이면 $K$의 랭크는 $4$, $7$, $10$, $19$ 가운데 하나임을 보여라.
3. 네 값이 모두 나타나는 $G$와 $H$의 예를 들어라.
:::

:::solution
[[schreier-index-formula|슈라이어 지표 공식]]의 (1)을 "공식"이라 부른다.

**1.** $m = [G : H]$라 하면 공식에 의해 $1 + 3m = 19$이므로 $m = 6$이다.

**2.** $a^{-1}b \in H$이면 $a^{-1}b \in K$이므로 $aH$를 $aK$로 보내는 전사 $G/H \to G/K$가 있다. 따라서 $K$의 지표 $k$는 유한하고, 공식에 의해 $K$는 랭크가 $1 + 3k$인 자유군이다. $K$의 원소를 대표로 하는 $H$의 왼쪽 잉여류는 $G/H$의 원소이므로 $K$에서 $H$의 지표 $l$도 유한하다. $K$와 그 부분군 $H$에 공식을 쓰면
$$
\begin{aligned}
19 &= 1 + l\,\bigl((1 + 3k) - 1\bigr) \\
&= 1 + 3kl
\end{aligned}
$$
이므로 $kl = 6$이다. 따라서 $k$는 $1$, $2$, $3$, $6$ 가운데 하나이고 $K$의 랭크 $1 + 3k$는 $4$, $7$, $10$, $19$ 가운데 하나이다.

**3.** $S$가 원소가 $4$개인 집합이고 $G = F(S)$라 하자. 모든 $s \in S$에서 $f(s) = [1]$인 준동형 $f : G \to (\mathbb{Z}_6, +)$는 전사이다. $H = \operatorname{Ker} f$라 하고, $k = 1, 2, 3, 6$에 대하여
$$
K_k = \{g \in G : f(g) \in \langle [k] \rangle\}
$$
라 하자. $\mathbb{Z}_6$에서 $[k]$의 위수는 $6/k$이므로 $\langle [k] \rangle$의 지표는 $k$이다. $a, b \in G$에서 $aK_k = bK_k$인 것은 정확히 $-f(a) + f(b) \in \langle [k] \rangle$일 때이고 $f$는 전사이므로 $[G : K_k] = k$이다. $H = K_6$의 지표는 $6$이므로 랭크는 $19$이고, $H \subseteq K_k$이며 $K_k$의 랭크는 $1 + 3k$이다. 곧 $4$, $7$, $10$, $19$가 모두 나타난다.
:::

:::exercise[지표가 유한한 부분군에는 거듭제곱이 든다]
1. $G$가 군이고 $H$가 $G$의 지표가 $m$인 부분군이면, 모든 $g \in G$에 대하여 $1 \le k \le m$이고 $g^k \in H$인 정수 $k$가 있음을 보여라.
2. $x \ne y$이고 $F = F(\{x, y\})$라 하자. $F$의 부분군
   $$
   \begin{aligned}
   H = \langle \{&x^2,\ y^2,\ xy^2x^{-1}, \\
   &yx^2y^{-1}\} \rangle
   \end{aligned}
   $$
   의 지표가 무한함을 보여라.
:::

:::solution
**1.** $0 \le i \le m$인 정수 $i$에 왼쪽 잉여류 $g^iH$를 대응시킨다. 정수는 $m + 1$개이고 왼쪽 잉여류는 $m$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $0 \le i < j \le m$이고 $g^iH = g^jH$인 $i$, $j$가 있다. [[left-coset|잉여류]]의 (3)에 의해 $g^{j-i} = (g^i)^{-1}g^j \in H$이고, $k = j - i$는 $1 \le k \le m$을 만족한다.

**2.** [[infinite-dihedral-group|무한 이면체군]] $\operatorname{D}_\infty$와 그 원소 $\tau$, $\sigma$를 쓴다. 항등원은 $e$이다. $\varphi(x) = \tau\sigma$, $\varphi(y) = \sigma$인 준동형 $\varphi : F \to \operatorname{D}_\infty$를 생각한다([[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)). 무한 이면체군의 (3)에 의해 $\tau\sigma$와 $\sigma$의 위수는 $2$이므로 $\varphi(x^2) = \varphi(y^2) = e$이다. 핵은 정규부분군이므로 $xy^2x^{-1}$과 $yx^2y^{-1}$도 핵의 원소이다. 따라서 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $H \subseteq \operatorname{Ker} \varphi$이다.

그런데 $\varphi(xy) = \tau\sigma\sigma = \tau$의 위수는 무한하므로, $k \ge 1$이면 $\varphi((xy)^k) = \tau^k \ne e$이고 $(xy)^k \notin H$이다. $H$의 지표가 유한하면 1에 의해 $(xy)^k \in H$인 $k \ge 1$이 있어야 하므로 모순이다. 따라서 $H$의 지표는 무한하다.
:::

:::exercise[지표가 작은 부분군의 개수]
1. 무한 이면체군 $\operatorname{D}_\infty$의 지표가 $2$인 부분군은 몇 개인가?
2. $\operatorname{D}_\infty$의 지표가 $3$인 부분군은 몇 개인가? 그 가운데 정규부분군이 있는가?
3. $G$가 랭크가 $3$인 자유군일 때, $G$의 지표가 $3$인 부분군 가운데 정규부분군이 아닌 것은 몇 개인가?
:::

:::solution
[[counting-subgroups-of-finite-index|지표가 정해진 부분군의 개수]]의 (1)에 의해, $k \ge 2$이면 군 $G$의 지표가 $k$인 부분군 하나마다 추이적인 준동형 $G \to S_k$가 정확히 $(k - 1)!$개 있고, 추이적인 준동형은 모두 그렇게 나온다. 따라서 지표가 $k$인 부분군의 개수는 추이적인 준동형의 개수를 $(k - 1)!$로 나눈 것이다.

[[infinite-dihedral-group|무한 이면체군]]의 (4)의 (ii)에 의해 $\operatorname{D}_\infty$는 표시 $\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle$을 가지므로, [[group-presentation|생성원과 관계로 정한 군]]의 (4)에 의해 준동형 $\operatorname{D}_\infty \to S_k$는 $p^2 = q^2 = i$인 순서쌍 $(p, q) \in S_k \times S_k$와 하나씩 짝지어진다. 준동형의 상은 $\langle \{p, q\} \rangle$이다.

**1.** $S_2 = \{i, (1\ 2)\}$의 두 원소는 모두 제곱이 $i$이므로 순서쌍은 $4$개이다. 추이적이 아닌 것은 $(i, i)$ 하나이다. 나머지 $3$개는 $(1\ 2)$를 상의 원소로 가지므로 추이적이다. 따라서 지표가 $2$인 부분군은 $3 / 1! = 3$개이다.

**2.** $S_3$에서 제곱이 $i$인 원소는 $i$와 호환 셋이다. $p$나 $q$가 $i$이거나 $p = q$이면 상은 $\{i\}$이거나 호환 하나가 생성하는 부분군이고, 이것은 어떤 점을 고정하므로 추이적이 아니다. $p$와 $q$가 서로 다른 호환이면 세 점을 $u$, $v$, $w$로 이름 붙여 $p = (u\ v)$, $q = (v\ w)$로 쓸 수 있다. $p$가 $u$와 $v$를, $q$가 $v$와 $w$를 서로 옮기므로 이때는 추이적이다. 이런 순서쌍은 $3 \cdot 2 = 6$개이므로 지표가 $3$인 부분군은 $6 / 2! = 3$개이다.

$N$이 지표가 $3$인 정규부분군이면 몫군 $\operatorname{D}_\infty/N$은 원소가 $3$개이다. $\operatorname{D}_\infty$는 제곱이 항등원인 두 원소로 생성되므로 몫군도 그렇다. 원소가 $3$개인 군에서 제곱이 항등원인 원소의 위수는 $3$과 $2$를 모두 나누므로 $1$이고, 그런 원소는 항등원뿐이다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)). 그러면 몫군은 자명해야 하므로 모순이다. 따라서 지표가 $3$인 부분군 셋은 모두 정규부분군이 아니다.

**3.** 지표가 정해진 부분군의 개수의 (3)에 의해 지표가 $3$인 부분군은 $97$개이다. 같은 항목의 (5)에서 $p = 3$, $n = 3$으로 두면 그 가운데 정규부분군의 개수 $M$은 $2M = 3^3 - 1 = 26$을 만족하므로 $M = 13$이다. 따라서 정규부분군이 아닌 것은 $97 - 13 = 84$개이다.
:::

:::exercise[$x^2y^2x^{-2}y^{-2}$을 가려내는 대칭군]
$x \ne y$이고 $F = F(\{x, y\})$, $g = x^2y^2x^{-2}y^{-2}$이라 하자.

1. [[free-groups-are-residually-finite|자유군의 원소를 유한군에서 가려내기]]의 (1)은 어떤 대칭군에서 $g$를 가려낼 수 있다고 말하는가?
2. $n \le 3$인 자연수 $n$에 대하여, 모든 준동형 $f : F \to S_n$에서 $f(g)$는 항등치환임을 보여라.
3. $f(x) = (1\ 2\ 3\ 4)$, $f(y) = (1\ 2\ 3)$인 준동형 $f : F \to S_4$에서 $f(g)$를 구하라.
:::

:::solution
**1.** $g$는 글자 $8$개로 된 줄인 낱말이므로 $\operatorname{len}(g) = 8$이고, 그 (1)은 $f(g)$가 항등치환이 아닌 준동형 $f : F \to S_9$가 있다고 말한다.

**2.** $p = f(x)$, $q = f(y)$라 하면 $f(g) = p^2q^2p^{-2}q^{-2}$이다. $p^2$과 $q^2$이 교환되면 이것은 항등치환이다. $n \le 2$이면 $S_n$은 아벨군이므로([[symmetric-group|대칭군]]의 (2), (3)) 그렇다. $n = 3$이면 $S_3$의 원소는 $A_3$의 원소이거나 호환이다([[alternating-group|교대군]]의 (7)). $A_3$의 원소의 제곱은 $A_3$의 원소이고 호환의 제곱은 항등치환이므로 $p^2, q^2 \in A_3$이다. $|A_3| = 3$이므로 $A_3$은 순환군이고([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)) 아벨군이다. 따라서 $p^2$과 $q^2$은 교환된다.

**3.** $p = (1\ 2\ 3\ 4)$, $q = (1\ 2\ 3)$이라 하면 $p^2 = (1\ 3)(2\ 4)$이고 $q^2 = (1\ 3\ 2)$이다. $p^{-2} = p^2$이다. $q^2$은 $1$, $3$, $2$, $4$를 차례로 $3$, $2$, $1$, $4$로 보내므로 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해
$$
\begin{aligned}
q^2p^{-2}q^{-2} &= q^2\,(1\ 3)(2\ 4)\,q^{-2} \\
&= (3\ 2)(1\ 4)
\end{aligned}
$$
이다. 따라서
$$
f(g) = (1\ 3)(2\ 4)(3\ 2)(1\ 4)
$$
이다. 오른쪽부터 적용하면 $1$은 $4$를 거쳐 $2$로, $2$는 $3$을 거쳐 $1$로, $3$은 $2$를 거쳐 $4$로, $4$는 $1$을 거쳐 $3$으로 가므로 $f(g) = (1\ 2)(3\ 4)$이다. 이것은 항등치환이 아니다.

곧 $g$를 가려내는 가장 작은 $S_n$은 $S_4$이다. 정리의 $S_9$는 길이만 보고 정한 것이라 필요한 것보다 클 수 있다.
:::

:::exercise[자기 자신으로 가는 전사 준동형]
1. $G$가 유한집합으로 생성되는 잔류유한군이고 $f : G \to G$가 전사인 준동형이라 하자. $f$는 단사임을 보여라. (힌트: 유한군 $Q$로 가는 준동형 $\psi : G \to Q$를 $\psi \circ f$로 보내는 함수를 생각하라.)
2. $G$가 랭크가 $n$인 자유군이고 $X \subseteq G$가 원소가 $n$개인 집합이며 $G$를 생성하면, $X$는 $G$의 자유 기저임을 보여라.
3. 1에서 "유한집합으로 생성되는"이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $E$를 $G$를 생성하는 유한집합이라 하고 $e$를 $G$의 항등원이라 하자. $f$가 단사가 아니라고 하면 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $g \ne e$이고 $f(g) = e$인 $g \in G$가 있다. $G$가 잔류유한군이므로([[free-groups-are-residually-finite|자유군의 원소를 유한군에서 가려내기]]의 정의) $\varphi(g)$가 항등원이 아닌 유한군 $Q$와 준동형 $\varphi : G \to Q$가 있다.

준동형 $G \to Q$ 전체의 집합을 $\mathcal{H}$라 하자. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)에 의해 준동형은 $E$에서의 값으로 정해지므로, 준동형을 $E$로 제한하는 함수 $\mathcal{H} \to Q^E$는 단사이다. $Q^E$는 유한집합이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)) $\mathcal{H}$도 유한집합이다.

$\Phi(\psi) = \psi \circ f$인 함수 $\Phi : \mathcal{H} \to \mathcal{H}$를 생각한다. $\psi \circ f = \psi' \circ f$이면, $G$의 모든 원소가 $f(h)$ 꼴이므로 $\psi = \psi'$이다. 곧 $\Phi$는 단사이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|\Phi(\mathcal{H})| = |\mathcal{H}|$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\Phi(\mathcal{H}) = \mathcal{H}$이다. 따라서 $\varphi = \psi \circ f$인 $\psi \in \mathcal{H}$가 있다. 그러면 $\varphi(g) = \psi(f(g)) = \psi(e)$는 $Q$의 항등원이 되어 모순이다.

**2.** $B$를 $G$의 자유 기저라 하면 $|B| = n = |X|$이므로 전단사 $h : B \to X$가 있다. [[free-basis-of-a-group|자유 기저]]의 (4)의 (나)에 의해 모든 $b \in B$에서 $f(b) = h(b)$인 준동형 $f : G \to G$가 있다. $f$의 상은 $X$를 포함하는 부분군이고 $X$가 $G$를 생성하므로 $f$는 전사이다. $G$는 유한집합 $X$로 생성되고, 자유군의 원소를 유한군에서 가려내기의 (4)에 의해 잔류유한군이다. 따라서 1에 의해 $f$는 단사이고, 동형사상이다. 자유 기저의 (5)의 (iii)에 의해 $f(B) = X$는 $G$의 자유 기저이다.

**3.** $\varphi(1) = \varepsilon$이고 모든 $k \in \mathbb{N}$에서 $\varphi(k + 1) = \kappa_{\mathbb{N}}(k)$인 함수 $\varphi : \mathbb{N} \to F(\mathbb{N})$이 정하는 준동형 $f = \widehat{\varphi} : F(\mathbb{N}) \to F(\mathbb{N})$을 생각한다. $F(\mathbb{N})$은 자유군이므로 잔류유한군이다. $\varphi$의 값 가운데 $\kappa_{\mathbb{N}}(k)$가 모두 있으므로 [[universal-property-of-free-groups|자유군의 보편 성질]]의 (2)의 (i)에 의해 $f$는 전사이다. 그러나 $f(\kappa_{\mathbb{N}}(1)) = \varepsilon$이고 $\kappa_{\mathbb{N}}(1) \ne \varepsilon$이므로 $f$는 단사가 아니다.
:::
