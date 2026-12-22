---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[이면체군에서 반사 $s$의 정규닫힘]
$n \ge 3$인 자연수 $n$과 이면체군 $D_n$의 원소 $r$, $s$를 생각하고 $N = \operatorname{Ncl}_{D_n}(\{s\})$라 하자.

1. $n$이 홀수이면 $N = D_n$임을 보여라.
2. $n$이 짝수이면 $D_n/N$은 $\mathbb{Z}_2$와 동형이고 $N$은 원소를 $n$개 가짐을 보여라. $N$의 원소를 모두 구하라.
:::

:::solution
[[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (2)에 의해 $\overline{a}$를 $r$로, $\overline{b}$를 $s$로 보내는 동형사상 $P_n \to D_n$이 있다. 여기서
$$
\begin{aligned}
P_n = \langle a, b \mid{} &a^n = 1,\ b^2 = 1, \\
&bab^{-1} = a^{-1} \rangle
\end{aligned}
$$
이다. [[normal-closure|정규닫힘]]의 (4)에 의해 이 동형사상은 $\operatorname{Ncl}(\{\overline{b}\})$를 $N$으로 보낸다. 따라서 [[changing-a-presentation|표시를 바꾸는 방법]]의 (2)에 의해 $D_n/N$은 $P_n$에 관계 "$b = 1$"을 더한 표시의 군과 동형이다. 그 관계는 $b$를 지우는 관계이므로 같은 항목의 (4)를 $u(b) = \varepsilon$으로 쓴다. $b$에 $\varepsilon$을 넣으면 네 관계는 $a^n$, $\varepsilon$, $a \cdot a = a^2$, $\varepsilon$이 된다. 그러므로
$$
D_n/N \cong \langle a \mid a^n = 1,\ a^2 = 1 \rangle
$$
이다. (항등원 $\varepsilon$은 늘 따름 관계이므로 빼도 같은 군이다.)

**1.** $n = 2q + 1$인 정수 $q$가 있다. 오른쪽 군에서 $\overline{a} = \overline{a}^{\,n}\,(\overline{a}^{\,2})^{-q} = \overline{\varepsilon}$이고 $\overline{a}$가 이 군을 생성하므로([[group-presentation|생성원과 관계로 정한 군]]의 (2)) 이 군은 원소가 하나이다. 따라서 $D_n/N$의 원소는 하나이고 $N = D_n$이다.

**2.** $n = 2q$인 정수 $q$가 있다. $a^n = (a^2)^q$은 $a^2$의 따름 관계이므로 표시를 바꾸는 방법의 (1)의 (i)에 의해 오른쪽 군은 $\langle a \mid a^2 = 1 \rangle$이고, [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (i)에 의해 $\mathbb{Z}_2$와 동형이다. $|D_n| = 2n$이므로([[dihedral-group|이면체군]]의 (4)) [[quotient-group|몫군]]의 (5)에 의해 $2n = 2|N|$, 곧 $|N| = n$이다.

$s \in N$이고 $N$은 정규부분군이므로 $rsr^{-1} \in N$이다. 이면체군의 (3)에 의해 $rsr^{-1} = (rs)r^{-1} = r^2 s$이므로 $r^2 = (r^2 s)s \in N$이다. 따라서 $0 \le j \le q - 1$인 모든 정수 $j$에서 $r^{2j}$과 $r^{2j}s$가 $N$에 든다. 이면체군의 (4)에 의해 이 $2q = n$개는 서로 다르므로 이것이 $N$의 원소 전부이다.
$$
\begin{aligned}
N = {}&\{r^{2j} : 0 \le j \le q - 1\} \\
&\cup \{r^{2j}s : 0 \le j \le q - 1\}
\end{aligned}
$$
:::

:::exercise[준동형의 개수로 두 군을 견주기]
$$
\begin{aligned}
P &= \langle a, b \mid ab = ba \rangle, \\
K &= \langle a, b \mid aba^{-1} = b^{-1} \rangle
\end{aligned}
$$
이라 하자.

1. $P$에서 $S_3$으로 가는 준동형과 $K$에서 $S_3$으로 가는 준동형의 개수를 각각 구하라.
2. $P$에서 $(\mathbb{Z}_3, +)$로 가는 준동형과 $K$에서 $(\mathbb{Z}_3, +)$로 가는 준동형의 개수를 각각 구하라.
3. $P$와 $K$는 동형이 아님을 보여라.
:::

:::solution
[[group-presentation|생성원과 관계로 정한 군]]의 (4)에 의해, 군 $G$로 가는 준동형 $P \to G$는 $xy = yx$인 순서쌍 $(x, y) \in G \times G$와, 준동형 $K \to G$는 $xyx^{-1} = y^{-1}$인 순서쌍 $(x, y) \in G \times G$와 하나씩 짝지어진다. 여기서 $x$는 $\overline{a}$의 상이고 $y$는 $\overline{b}$의 상이다.

**1.** $S_3$의 원소는 $i$, 호환 셋, 길이 $3$인 순환치환 둘이다([[alternating-group|교대군]]의 (7)). $y \in S_3$마다 조건을 만족하는 $x$를 센다. 켤레는 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)로 계산한다.

- $y = i$이면 두 조건 모두 모든 $x$에서 성립한다. $x$는 $6$개이다.
- $y = (p\ q)$가 호환이면 $y^{-1} = y$이므로 두 조건은 모두 $xyx^{-1} = y$이다. $xyx^{-1} = (x(p)\ x(q))$이므로 이것은 $x$가 $\{p, q\}$를 $\{p, q\}$로 보낸다는 것이고, 그때 나머지 한 점은 고정된다. 따라서 $x$는 $i$와 $y$의 $2$개이다.
- $y$가 길이 $3$인 순환치환이면 $y = (1\ 2\ 3)$이거나 $y = (1\ 3\ 2) = (1\ 2\ 3)^{-1}$이다. $x \in A_3 = \langle (1\ 2\ 3) \rangle$이면 $xyx^{-1} = y$이다. $x$가 호환이면
  $$
  \begin{aligned}
  (1\ 2)(1\ 2\ 3)(1\ 2)^{-1} &= (2\ 1\ 3), \\
  (1\ 3)(1\ 2\ 3)(1\ 3)^{-1} &= (3\ 2\ 1), \\
  (2\ 3)(1\ 2\ 3)(2\ 3)^{-1} &= (1\ 3\ 2)
  \end{aligned}
  $$
  이고 셋 다 $(1\ 3\ 2)$이므로, 양쪽의 역원도 함께 보면 $xyx^{-1} = y^{-1}$이다. $y \ne y^{-1}$이므로 $xy = yx$인 $x$는 $A_3$의 $3$개이고 $xyx^{-1} = y^{-1}$인 $x$는 호환 $3$개이다.

따라서 두 개수는 모두
$$
1 \cdot 6 + 3 \cdot 2 + 2 \cdot 3 = 18
$$
이다.

**2.** $\mathbb{Z}_3$은 아벨군이므로 모든 순서쌍이 첫 조건을 만족하고, 준동형 $P \to \mathbb{Z}_3$은 $3 \cdot 3 = 9$개이다. 둘째 조건은 덧셈으로 $x + y - x = -y$, 곧 $y + y = [0]$이다. $[1] + [1] = [2]$이고 $[2] + [2] = [1]$이므로 $y = [0]$이고 $x$는 아무 원소이다. 따라서 준동형 $K \to \mathbb{Z}_3$은 $3$개이다.

**3.** 동형사상 $\theta : K \to P$가 있다고 하자. 준동형 $f : P \to \mathbb{Z}_3$을 $f \circ \theta$로 보내는 함수는 준동형 $P \to \mathbb{Z}_3$ 전체의 집합에서 준동형 $K \to \mathbb{Z}_3$ 전체의 집합으로의 전단사이다. $h$를 $h \circ \theta^{-1}$로 보내는 함수가 그 역이기 때문이다. 그러면 $9 = 3$이 되어 모순이다. 따라서 $P$와 $K$는 동형이 아니다. $S_3$으로 가는 준동형의 개수는 둘 다 $18$이어서 이것만으로는 두 군을 가려내지 못한다.
:::

:::exercise[$xyx = yxy$에 $x^2 = 1$을 더하기]
$P = \langle x, y \mid xyx = yxy,\ x^2 = 1 \rangle$이라 하자.

1. $P$에서 $(\overline{x}\,\overline{y})\,\overline{x}\,(\overline{x}\,\overline{y})^{-1} = \overline{y}$임을 보이고, 이로부터 $\overline{y}^{\,2} = \overline{\varepsilon}$과 $(\overline{x}\,\overline{y})^3 = \overline{\varepsilon}$을 보여라.
2. $P$가 $S_3$과 동형임을 보여라.
:::

:::solution
1에서는 $P$의 원소 $\overline{x}$, $\overline{y}$를 $x$, $y$로, 항등원을 $1$로 줄여 쓴다.

**1.** $xyx = yxy$를 $(xy)x = y(xy)$로 읽고 오른쪽에 $(xy)^{-1}$을 곱하면 $(xy)x(xy)^{-1} = y$이다. 따라서
$$
\begin{aligned}
y^2 &= (xy)x^2(xy)^{-1} \\
&= (xy)(xy)^{-1} = 1
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
(xy)^3 &= (xyx)(yxy) = (yxy)(yxy) \\
&= yx\,y^2\,xy = y\,x^2\,y \\
&= y^2 = 1
\end{aligned}
$$
이다.

**2.** $Q = \langle x, y \mid x^2 = 1,\ y^2 = 1,\ (xy)^3 = 1 \rangle$이라 하자. 1에 의해 $Q$의 관계의 류는 모두 $P$에서 항등원이다. 거꾸로 $Q$에서는 $\overline{x}^{\,-1} = \overline{x}$, $\overline{y}^{\,-1} = \overline{y}$이고 $(\overline{x}\,\overline{y}\,\overline{x})(\overline{y}\,\overline{x}\,\overline{y}) = \overline{\varepsilon}$이므로
$$
\begin{aligned}
\overline{x}\,\overline{y}\,\overline{x} &= (\overline{y}\,\overline{x}\,\overline{y})^{-1} \\
&= \overline{y}^{\,-1}\,\overline{x}^{\,-1}\,\overline{y}^{\,-1} = \overline{y}\,\overline{x}\,\overline{y}
\end{aligned}
$$
이고, $P$의 관계의 류는 모두 $Q$에서 항등원이다. 따라서 [[changing-a-presentation|표시를 바꾸는 방법]]의 (1)에 의해 $P = Q$이다. [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (5)에 의해 $S_3$은 $x$에서 $(1\ 3)$, $y$에서 $(1\ 2)$를 값으로 하는 함수로 표시 $Q$를 갖는다. 그러므로 $P \cong S_3$이다.
:::

:::exercise[원소가 $21$개인 군의 표시]
1. $G = \langle a, b \mid a^7 = 1,\ b^3 = 1,\ bab^{-1} = a^2 \rangle$의 모든 원소는 $0 \le k \le 6$, $0 \le l \le 2$인 정수 $k$, $l$에 대한 $\overline{a}^{\,k}\,\overline{b}^{\,l}$임을 보여라.
2. $\mathbb{Z}_7$의 치환 $\alpha([c]) = [c + 1]$, $\beta([c]) = [2c]$를 써서 $G$의 원소가 정확히 $21$개이고 $G$가 아벨군이 아님을 보여라.
3. 관계 "$bab^{-1} = a^2$"을 "$bab^{-1} = a^3$"으로 바꾼 군 $H = \langle a, b \mid a^7 = 1,\ b^3 = 1,\ bab^{-1} = a^3 \rangle$의 원소의 개수를 구하라.
:::

:::solution
**1.** 정수 $k$에서 $\overline{b}\,\overline{a}^{\,k}\,\overline{b}^{\,-1} = (\overline{b}\,\overline{a}\,\overline{b}^{\,-1})^k = \overline{a}^{\,2k}$이므로 $\overline{b}\,\overline{a}^{\,k} = \overline{a}^{\,2k}\,\overline{b}$이다. $X = \{\overline{a}^{\,k}\,\overline{b}^{\,l} : k, l \in \mathbb{Z}\}$라 하면
$$
\begin{aligned}
\overline{a}\,(\overline{a}^{\,k}\,\overline{b}^{\,l}) &= \overline{a}^{\,k+1}\,\overline{b}^{\,l}, \\
\overline{b}\,(\overline{a}^{\,k}\,\overline{b}^{\,l}) &= \overline{a}^{\,2k}\,\overline{b}^{\,l+1}
\end{aligned}
$$
이므로 $X$는 왼쪽에 $\overline{a}$와 $\overline{b}$를 곱하는 것에 대해 닫혀 있다. $\overline{a}^{\,-1} = \overline{a}^{\,6}$이고 $\overline{b}^{\,-1} = \overline{b}^{\,2}$이므로 $\overline{a}^{\,-1}$과 $\overline{b}^{\,-1}$을 곱하는 것에 대해서도 닫혀 있다. $\overline{\varepsilon} \in X$이고 $G$의 모든 원소는 $\overline{a}$, $\overline{b}$와 그 역원으로 된 곱이므로([[group-presentation|생성원과 관계로 정한 군]]의 (2)) 곱의 길이에 대한 귀납법에 의해 $X = G$이다. $\overline{a}^{\,7} = \overline{b}^{\,3} = \overline{\varepsilon}$이므로 지수를 $7$과 $3$으로 나눈 나머지로 바꾸어도 된다.

**2.** $2 \cdot 4 = 8 \equiv 1 \pmod 7$이므로 $\beta$는 $[c]$를 $[4c]$로 보내는 함수를 역함수로 갖는 치환이다. $\alpha$도 치환이다. $\alpha^7([c]) = [c + 7] = [c]$, $\beta^3([c]) = [8c] = [c]$이고
$$
\begin{aligned}
(\beta\alpha\beta^{-1})([c]) &= \beta([4c + 1]) \\
&= [8c + 2] = [c + 2] \\
&= \alpha^2([c])
\end{aligned}
$$
이므로 $a$를 $\alpha$로, $b$를 $\beta$로 보내는 함수는 세 관계를 지킨다. 따라서 생성원과 관계로 정한 군의 (3)에 의해 $f(\overline{a}) = \alpha$, $f(\overline{b}) = \beta$인 준동형 $f : G \to S_{\mathbb{Z}_7}$이 있다. $f(\overline{a}^{\,k}\,\overline{b}^{\,l}) = \alpha^k\beta^l$은 $[c]$를 $[2^l c + k]$로 보낸다. 이 치환의 $[0]$에서의 값은 $[k]$이고, $[1]$에서의 값에서 그것을 빼면 $[2^l]$이다. $l = 0, 1, 2$에서 $[2^l]$은 $[1]$, $[2]$, $[4]$로 서로 다르므로, $0 \le k \le 6$, $0 \le l \le 2$인 $21$개의 순서쌍 $(k, l)$은 서로 다른 치환을 준다. 그러므로 1에서 구한 $21$개의 원소는 서로 다르고 $|G| = 21$이다.

$\overline{b}\,\overline{a}\,\overline{b}^{\,-1} = \overline{a}^{\,2} \ne \overline{a}$이므로 $G$는 아벨군이 아니다.

**3.** $H$에서 $\overline{b}\,\overline{a}^{\,k}\,\overline{b}^{\,-1} = \overline{a}^{\,3k}$이므로 $\overline{b}^{\,3}\,\overline{a}\,\overline{b}^{\,-3} = \overline{a}^{\,27}$이다. $\overline{b}^{\,3} = \overline{\varepsilon}$이므로 $\overline{a} = \overline{a}^{\,27}$, 곧 $\overline{a}^{\,26} = \overline{\varepsilon}$이다. $3 \cdot 26 - 11 \cdot 7 = 1$이므로
$$
\overline{a} = (\overline{a}^{\,26})^3\,(\overline{a}^{\,7})^{-11} = \overline{\varepsilon}
$$
이다. 곧 $a$는 따름 관계이므로 [[changing-a-presentation|표시를 바꾸는 방법]]의 (1)의 (i)에 의해 관계 "$a = 1$"을 더해도 같은 군이고, 그 (4)로 $a$를 지우면 $a$에 $\varepsilon$을 넣은 관계 가운데 $\varepsilon$이 아닌 것은 $b^3$뿐이다. 따라서 $H \cong \langle b \mid b^3 = 1 \rangle$이고, [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (i)에 의해 $H$의 원소는 $3$개이다.
:::

:::exercise[$bab^{-1} = a^2$ 하나로 정한 군]
$G = \langle a, b \mid bab^{-1} = a^2 \rangle$이라 하자.

1. $\mathbb{R}$의 치환 $\alpha(t) = t + 1$, $\beta(t) = 2t$를 써서 $\overline{a}$의 위수가 무한하고 $G$가 아벨군이 아님을 보여라.
2. $G$의 아벨화가 $(\mathbb{Z}, +)$와 동형임을 보여라.
3. 모든 자연수 $n$에 대하여 $g_n^{2^n} = \overline{a}$인 $g_n \in G$가 있음을 보여라.
4. $G$는 자유군이 아님을 보여라.
:::

:::solution
**1.** 모든 실수 $t$에서
$$
\begin{aligned}
(\beta\alpha\beta^{-1})(t) &= 2\bigl(\tfrac{1}{2}t + 1\bigr) \\
&= t + 2 = \alpha^2(t)
\end{aligned}
$$
이므로 $a$를 $\alpha$로, $b$를 $\beta$로 보내는 함수는 관계를 지키고, [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해 $f(\overline{a}) = \alpha$, $f(\overline{b}) = \beta$인 준동형 $f : G \to S_{\mathbb{R}}$이 있다. $k$가 자연수이면 $f(\overline{a}^{\,k})(0) = \alpha^k(0) = k \ne 0$이므로 $\overline{a}^{\,k} \ne \overline{\varepsilon}$이다. 따라서 $\overline{a}$의 위수는 무한하다. $\alpha(\beta(0)) = 1$이고 $\beta(\alpha(0)) = 2$이므로 $\alpha\beta \ne \beta\alpha$이고, $\overline{a}\,\overline{b} \ne \overline{b}\,\overline{a}$이다.

**2.** 관계는 원소 $bab^{-1}a^{-2}$이고 그 지수 합은 $a$에서 $1 - 2 = -1$, $b$에서 $1 - 1 = 0$이다. [[abelianization-of-a-presentation|표시의 아벨화]]의 (2)에 의해 $G$의 아벨화는 $\mathbb{Z}^{(\{a, b\})}/\langle -e_a \rangle$와 동형이다. $me_a + ne_b$를 $n$으로 보내는 함수 $\mathbb{Z}^{(\{a, b\})} \to \mathbb{Z}$는 전사인 준동형이고 그 핵은 $\{me_a : m \in \mathbb{Z}\} = \langle -e_a \rangle$이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 아벨화는 $\mathbb{Z}$와 동형이다.

**3.** 모든 정수 $n \ge 0$에서 $\overline{b}^{\,n}\,\overline{a}\,\overline{b}^{\,-n} = \overline{a}^{\,2^n}$임을 귀납법으로 보인다. $n = 0$이면 양쪽이 $\overline{a}$이다. $n$에서 성립하면
$$
\begin{aligned}
\overline{b}^{\,n+1}\,\overline{a}\,\overline{b}^{\,-(n+1)} &= \overline{b}\,\overline{a}^{\,2^n}\,\overline{b}^{\,-1} \\
&= (\overline{b}\,\overline{a}\,\overline{b}^{\,-1})^{2^n} \\
&= \overline{a}^{\,2 \cdot 2^n} = \overline{a}^{\,2^{n+1}}
\end{aligned}
$$
이다. $g_n = \overline{b}^{\,-n}\,\overline{a}\,\overline{b}^{\,n}$으로 두면
$$
g_n^{2^n} = \overline{b}^{\,-n}\,\overline{a}^{\,2^n}\,\overline{b}^{\,n} = \overline{a}
$$
이다.

**4.** $G$가 자유군이라 하자. [[free-basis-of-a-group|자유 기저]]의 (3)에 의해 어떤 집합 $S$에 대한 동형사상 $\theta : G \to F(S)$가 있다. 1에 의해 $\overline{a} \ne \overline{\varepsilon}$이므로 $g = \theta(\overline{a}) \ne \varepsilon$이다. $n$이 자연수이면 $h_n = \theta(g_n)$은 $h_n^{2^n} = g \ne \varepsilon$을 만족하므로 $h_n \ne \varepsilon$이다. [[elements-of-a-free-group|자유군의 원소]]의 (1)에 의해 $h_n = u \frown c \frown u^{-1}$이고 $\operatorname{len}(c) \ge 1$인 $u$, $c$가 있어
$$
\begin{aligned}
\operatorname{len}(g) &= 2^n \operatorname{len}(c) + 2\operatorname{len}(u) \\
&\ge 2^n > n
\end{aligned}
$$
이다. 이것이 모든 자연수 $n$에서 성립해야 하지만 $n = \operatorname{len}(g)$로 두면 $\operatorname{len}(g) > \operatorname{len}(g)$가 되어 모순이다. 따라서 $G$는 자유군이 아니다.

$G$는 아벨군이 아니고 아벨화는 랭크가 $1$인 자유군의 아벨화와 같은 $\mathbb{Z}$이므로, 아벨화로 랭크를 견주어도 $G$가 자유군이 아님을 알 수 있다. 4의 논법은 $\overline{a}$가 $2^n$제곱근을 모두 갖는다는 것에서 바로 모순을 얻는다.
:::

:::exercise[아벨화의 원소가 $9$개인 두 군]
$$
\begin{aligned}
P &= \langle a, b \mid a^2bab^2 = 1, \\
&\qquad\quad ba^{-1}b^2a^2b = 1 \rangle, \\
Q &= \langle a, b \mid a^2bab^2 = 1, \\
&\qquad\quad ab^2a^{-1}b = 1 \rangle
\end{aligned}
$$
이라 하자.

1. $P$의 아벨화가 $\mathbb{Z}_9$와 동형임을 보여라.
2. $Q$의 아벨화가 $\mathbb{Z}_3 \times \mathbb{Z}_3$과 동형임을 보여라.
3. $P$와 $Q$는 동형이 아님을 보여라.
:::

:::solution
$S = \{a, b\}$라 하고 $\mathbb{Z}^{(S)}$의 원소 $me_a + ne_b$를 $(m, n)$으로 줄여 쓴다. 관계의 지수 합은
$$
\begin{aligned}
a^2bab^2 &: (3, 3), \\
ba^{-1}b^2a^2b &: (1, 4), \\
ab^2a^{-1}b &: (0, 3)
\end{aligned}
$$
이다. [[abelianization-of-a-presentation|표시의 아벨화]]의 (2)에 의해 아벨화는 관계의 지수 합이 생성하는 부분군으로 $\mathbb{Z}^{(S)}$를 나눈 몫과 동형이다.

**1.** $K = \langle \{(3, 3), (1, 4)\} \rangle$라 하고, $h(m, n) = [n - 4m]$인 준동형 $h : \mathbb{Z}^{(S)} \to \mathbb{Z}_9$를 생각한다. $h(0, n) = [n]$이므로 $h$는 전사이다. $h(3, 3) = [-9] = [0]$이고 $h(1, 4) = [0]$이므로 $K \subseteq \operatorname{Ker} h$이다. 거꾸로 $h(m, n) = [0]$이면 $n - 4m = 9t$인 정수 $t$가 있고, $(0, 9) = 3(1, 4) - (3, 3)$이므로
$$
\begin{aligned}
(m, n) &= m(1, 4) + (0, 9t) \\
&= (m + 3t)(1, 4) - t(3, 3)
\end{aligned}
$$
는 $K$의 원소이다. 따라서 $\operatorname{Ker} h = K$이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $P$의 아벨화는 $\mathbb{Z}_9$와 동형이다.

**2.** $K' = \langle \{(3, 3), (0, 3)\} \rangle$이라 하고, $h'(m, n) = ([m], [n])$인 준동형 $h' : \mathbb{Z}^{(S)} \to \mathbb{Z}_3 \times \mathbb{Z}_3$을 생각한다. $h'$은 전사이고 그 핵은 $\{(3p, 3q) : p, q \in \mathbb{Z}\}$이다. 두 관계의 지수 합은 이 핵에 들고,
$$
(3p, 3q) = p(3, 3) + (q - p)(0, 3)
$$
이므로 핵은 $K'$이다. 따라서 $Q$의 아벨화는 $\mathbb{Z}_3 \times \mathbb{Z}_3$과 동형이다.

**3.** $\mathbb{Z}_9$에서 $[1]$의 위수는 $9$이다. $\mathbb{Z}_3 \times \mathbb{Z}_3$의 모든 원소 $z$는 $3 \cdot z = ([0], [0])$을 만족하므로 위수가 $9$인 원소가 없다. 따라서 두 아벨화는 동형이 아니고, 표시의 아벨화의 (6)에 의해 $P$와 $Q$도 동형이 아니다. 두 아벨화의 원소의 개수는 모두 $9$이므로 개수만으로는 가려내지 못한다.
:::

:::exercise[위수가 $2$인 두 원소가 생성하는 군]
$n$이 자연수이고, $G$가 군이며, $x$와 $y$가 $G$의 서로 다른 원소로서 위수가 모두 $2$이고 $G = \langle \{x, y\} \rangle$이며 $xy$의 위수가 $n$이라 하자.

1. $n \ge 2$이고 $y \notin \langle xy \rangle$임을 보여라.
2. $G$는
   $$
   \begin{aligned}
   P_n = \langle a, b \mid{} &a^n = 1,\ b^2 = 1, \\
   &bab^{-1} = a^{-1} \rangle
   \end{aligned}
   $$
   과 동형이고 $|G| = 2n$임을 보여라.
3. $S_4$는 위수가 $2$인 두 원소로 생성되지 않음을 보여라.
4. 사원수군 $Q_8$은 위수가 $2$인 두 원소로 생성되지 않음을 보여라.
:::

:::solution
$G$의 항등원을 $e$로 쓴다. $x^2 = y^2 = e$이므로 $x^{-1} = x$, $y^{-1} = y$이다.

**1.** $n = 1$이면 $xy = e$이므로 $x = y^{-1} = y$가 되어 가정에 어긋난다. 따라서 $n \ge 2$이다.

$z = xy$라 하고 $y \in \langle z \rangle$라 하자. 그러면 $x = zy \in \langle z \rangle$이므로 $x$와 $y$는 $\langle z \rangle$의 서로 다른 두 원소이고 위수가 $2$이다. $\langle z \rangle$의 원소는 $0 \le k \le n - 1$인 정수 $k$에 대한 $z^k$이다([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)). $(z^k)^2 = e$이면 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $n \mid 2k$이고, $0 \le 2k < 2n$이므로 $2k = 0$이거나 $2k = n$이다. $z^0 = e$의 위수는 $1$이므로 위수가 $2$인 원소는 $2k = n$인 $k$에 대한 $z^k$ 하나뿐이거나 없다. 이것은 서로 다른 두 원소 $x$, $y$가 있다는 것과 어긋난다. 따라서 $y \notin \langle xy \rangle$이다.

**2.** $x^2 = y^2 = (xy)^n = e$이므로 [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해 $\overline{c}$를 $x$로, $\overline{d}$를 $y$로 보내는 준동형
$$
\begin{aligned}
f : \langle c, d \mid{} &c^2 = 1,\ d^2 = 1, \\
&(cd)^n = 1 \rangle \to G
\end{aligned}
$$
이 있고, $\{x, y\}$가 $G$를 생성하므로 $f$는 전사이다. 왼쪽의 군은 [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (5)에 의해 $P_n$과 동형이고, 그 (4)의 (iii)에 의해 원소가 정확히 $2n$개이다. 따라서 $G$는 유한군이고 $|G| \le 2n$이다([[image-of-finite-set|유한집합의 상]]의 (4)).

$H = \langle xy \rangle$는 원소가 $n$개이고, 1에 의해 $y \notin H$이므로 $H$와 [[left-coset|오른쪽 잉여류]] $Hy$는 서로소이며 $|Hy| = n$이다. 따라서 $|G| \ge 2n$이고, $|G| = 2n$이다. $f$는 원소가 $2n$개인 집합에서 원소가 $2n$개인 집합으로의 전사이므로 단사이다(유한집합의 상의 (2)). 곧 $f$는 동형사상이고 $G \cong P_n$이다.

**3.** 위수가 $2$인 두 원소 $x$, $y$가 $S_4$를 생성한다고 하자. $S_4$는 아벨군이 아니므로([[symmetric-group|대칭군]]의 (4)) 순환군이 아니고, 따라서 $x \ne y$이다. $S_4$는 유한군이므로 $xy$의 위수 $n$은 유한하다. 2에 의해 $2n = |S_4| = 24$이므로 $xy$는 위수가 $12$인 $S_4$의 원소이다.

그런데 [[order-of-a-permutation|치환의 위수]]의 (2)에 의해 $xy$의 위수는 $\{1, 2, 3, 4\}$를 나누는 궤도들의 크기의 최소공배수이고, 궤도의 크기의 합은 $4$이다. $1$, $2$, $3$의 최소공배수 $6$은 $4$의 배수가 아니므로 최소공배수가 $12$이려면 크기가 $4$인 궤도가 있어야 하고, $1$, $2$, $4$의 최소공배수 $4$는 $3$의 배수가 아니므로 크기가 $3$인 궤도도 있어야 한다. 그러면 크기의 합이 $7$ 이상이 되어 모순이다. 따라서 $S_4$는 그런 두 원소로 생성되지 않는다.

**4.** [[quaternion-group|사원수군]]의 (4)에 의해 $Q_8$에서 위수가 $2$인 원소는 하나뿐이다. 그 원소를 $c$라 하면, 위수가 $2$인 두 원소를 어떻게 골라도 둘 다 $c$이고 생성하는 부분군은 $\{e, c\}$이다. $|Q_8| = 8$이므로 이것은 $Q_8$이 아니다.
:::
