---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[비퇴화인 불변 형식을 갖는 가해 리 대수]
$E_{i,j}$는 $(i, j)$ 성분만 $1$이고 나머지가 $0$인 $3 \times 3$ 행렬이다. $d = -E_{2,2}$, $p = E_{1,2}$, $q = E_{2,3}$, $z = E_{1,3}$이라 하고 $L = \operatorname{span}_{\mathbb{C}}(d, p, q, z)$로 둔다.

1. $L$이 $\mathfrak{gl}_3(\mathbb{C})$의 가해 부분 리 대수임을 보이고, 네 기저 벡터에서 $\operatorname{Kil}_L$의 값과 $L^\perp$를 모두 구하라.
2. $b$가 $L$ 위의 대칭 쌍선형 범함수이고 $b(d, z) = b(p, q) = 1$이며 기저 벡터의 다른 쌍에서는 (순서만 바꾼 것을 빼고) 값이 $0$이라 하자. $b$가 불변이고 비퇴화임을 보여라.
3. $b$는 $L$의 어떤 표현의 대각합 형식도 아님을 보여라.
:::

:::solution
**1.** 계산하면
$$
\begin{gathered}
[d, p] = p, \quad [d, q] = -q, \quad [p, q] = z, \\
[d, z] = [p, z] = [q, z] = O
\end{gathered}
$$
이다. 따라서 $L$은 부분 리 대수이고 $L^{(1)} = \operatorname{span}_{\mathbb{C}}(p, q, z)$, $L^{(2)} = \operatorname{span}_{\mathbb{C}}(z)$, $L^{(3)} = \{O\}$이므로 가해이다.

$[L, L] = L^{(1)}$이므로 [[cartan-criterion-for-solvability|가해성의 카르탕 판정법]]의 (1)에 의해 $p, q, z$ 가운데 하나가 들어간 $\operatorname{Kil}_L$의 값은 모두 $0$이다. $\operatorname{ad}(d)$는 $d, p, q, z$를 차례로 $0, 1, -1, 0$배 하므로
$$
\operatorname{Kil}_L(d, d) = 0 + 1 + 1 + 0 = 2
$$
이다. 따라서 $\alpha d + \beta p + \gamma q + \delta z \in L^\perp$인 것은 정확히 $2\alpha = 0$일 때이고, $L^\perp = \operatorname{span}_{\mathbb{C}}(p, q, z) = [L, L]$이다.

**2.** $c(x, y, w) = b([x, y], w)$라 하자. $b$가 대칭이므로 $b(x, [y, w]) = b([y, w], x) = c(y, w, x)$이다. 따라서 $b$가 불변인 것은 $c(x, y, w) = c(y, w, x)$가 언제나 성립한다는 것과 같고, 양쪽이 변수마다 선형이므로 기저 벡터에서만 확인하면 된다. $c(x, y, w)$가 $0$이 아닌 기저 벡터의 순서는
$$
\begin{aligned}
c(d, p, q) &= b(p, q) = 1, \\
c(p, q, d) &= b(z, d) = 1, \\
c(q, d, p) &= b(q, p) = 1
\end{aligned}
$$
과, 앞의 두 변수를 바꾼 $c(p, d, q) = c(q, p, d) = c(d, q, p) = -1$뿐이다. 두 묶음은 저마다 순환에 의해 자신으로 옮겨지므로 $b$는 불변이다.

$x = \alpha d + \beta p + \gamma q + \delta z$이면
$$
\begin{aligned}
b(x, z) &= \alpha, & b(x, q) &= \beta, \\
b(x, p) &= \gamma, & b(x, d) &= \delta
\end{aligned}
$$
이다. 넷이 모두 $0$이면 $x = O$이므로 $b$는 비퇴화이다.

**3.** $(V, \sigma)$가 $L$의 표현이면 $z = [p, q] \in [L, L]$이므로 [[lie-theorem|리 정리]]의 (4)에 의해 $b_\sigma(d, z) = \operatorname{tr}(\sigma(d) \circ \sigma(z)) = 0$이다. $b(d, z) = 1$이므로 $b \ne b_\sigma$이다.

반단순성의 카르탕 판정법에서 "킬링 형식이 비퇴화"를 "비퇴화인 불변 형식이 있다"로 바꿀 수 없다는 예이다.
:::

:::exercise[행렬과 벡터를 묶은 5차원 리 대수의 킬링 형식]
$A \in \mathfrak{sl}_2(\mathbb{C})$와 $v \in \mathbb{C}^2$에 대하여
$$
(A, v) = \begin{pmatrix} A & v \\ 0 & 0 \end{pmatrix} \in \mathfrak{gl}_3(\mathbb{C})
$$
로 쓰고, 이런 행렬 전체를 $L$이라 하자. $N = \{(O, v) : v \in \mathbb{C}^2\}$, $S = \{(A, 0) : A \in \mathfrak{sl}_2(\mathbb{C})\}$로 둔다.

1. $L$이 부분 리 대수이고 $N$이 $L$의 아이디얼임을 보인 뒤, $x = (A, v)$, $y = (B, w)$일 때 $\operatorname{Kil}_L(x, y) = 5\operatorname{tr}(AB)$임을 보여라.
2. $L^\perp = N = \operatorname{Rad} L$임을 보여라.
3. $S$는 $L$의 부분 리 대수이지만 $\operatorname{Kil}_L$을 $S \times S$로 제한한 것은 $\operatorname{Kil}_S$가 아님을 보여라. 이것이 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (4)와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** 행렬을 곱하면 $(A, v)(B, w) = (AB, Aw)$이므로
$$
[(A, v), (B, w)] = ([A, B], \, Aw - Bv)
$$
이다. 따라서 $L$은 부분 리 대수이다. $(A, v)$를 $A$로 보내는 함수 $\varphi : L \to \mathfrak{sl}_2(\mathbb{C})$는 전사인 리 대수 준동형이고 핵이 $N$이므로 $N$은 아이디얼이다.

$T = \operatorname{ad}(x) \circ \operatorname{ad}(y)$라 하자. $\operatorname{ad}(x)$는 $N$에서 $(O, u)$를 $(O, Au)$로 보내므로 $T|_N$은 $(O, u)$를 $(O, ABu)$로 보내고, 그 대각합은 $\operatorname{tr}(AB)$이다. 또 $\varphi \circ T = \operatorname{ad}(A) \circ \operatorname{ad}(B) \circ \varphi$이다. [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (1)과 불변 형식과 킬링 형식의 (8)에 의해
$$
\begin{aligned}
\operatorname{Kil}_L(x, y) &= \operatorname{tr}(AB) \\
&\quad + \operatorname{Kil}_{\mathfrak{sl}_2(\mathbb{C})}(A, B) \\
&= \operatorname{tr}(AB) + 4\operatorname{tr}(AB) \\
&= 5\operatorname{tr}(AB)
\end{aligned}
$$
이다.

**2.** $x = (A, v) \in L^\perp$인 것은 정확히 모든 $B \in \mathfrak{sl}_2(\mathbb{C})$에서 $\operatorname{tr}(AB) = 0$일 때이다. $\mathfrak{sl}_2(\mathbb{C})$는 단순하므로 [[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)에 의해 그 킬링 형식 $4\operatorname{tr}(AB)$는 비퇴화이다. 따라서 $A = O$이고 $L^\perp = N$이다.

$N$은 가환이므로 가해 아이디얼이고 $L/N \cong \mathfrak{sl}_2(\mathbb{C})$는 반단순이다. [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (4)의 (iii)에 의해 $N = \operatorname{Rad} L$이다.

**3.** $[(A, 0), (B, 0)] = ([A, B], 0)$이므로 $S$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수이다. 따라서 $\operatorname{Kil}_S((A, 0), (B, 0)) = 4\operatorname{tr}(AB)$인데 $\operatorname{Kil}_L$의 값은 $5\operatorname{tr}(AB)$이다. $A = B = H$이면 $8$과 $10$이다. (4)는 아이디얼에 관한 것이고 $S$는 아이디얼이 아니다. 실제로 $[(H, 0), (O, e_1)] = (O, e_1) \notin S$이다.
:::

:::exercise[거듭제곱이 대각화 가능한 가역 사상]
$V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $T \in L(V, V)$의 대각화 가능 부분과 멱영 부분이 $S$, $N$이라 하자. $k$는 자연수이다.

1. $T^k$의 대각화 가능 부분이 $S^k$임을 보여라.
2. $T$가 가역이고 $T^k$가 대각화 가능이면 $T$도 대각화 가능임을 보여라. 특히 $T^k = i_V$이면 $T$는 대각화 가능이다.
3. 2에서 $T$가 가역이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
$S$와 $N$이 교환하므로 $S$, $N$, $T$의 다항식은 모두 서로 교환한다. "교환하는 사상의 (n)"은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 번호이다.

**1.** $R = T^{k-1} + T^{k-2} \circ S + \cdots + S^{k-1}$($k = 1$이면 $R = i_V$)이라 하자. $T - S = N$이므로
$$
T^k - S^k = N \circ R
$$
이다. $S^k$은 대각화 가능이고(교환하는 사상의 (4)), $N \circ R$은 멱영사상이다(교환하는 사상의 (5)의 (iii)). 둘은 교환하고 합이 $T^k$이므로 [[jordan-chevalley-decomposition-over-c|복소 선형사상의 조르당–슈발레 분해]]의 (1)의 유일성에 의해 $S^k$과 $N \circ R$이 $T^k$의 두 부분이다.

**2.** $T^k$가 대각화 가능이면 조르당–슈발레 분해의 (3)의 (iii)에 의해 $N \circ R = o$이다. $R$이 가역임을 보이면 $N = o$이고 $T$는 대각화 가능이다.

$T = S + N$이므로 각 $j$에서 $T^j - S^j$은 $N$과 어떤 다항식의 합성이다. 따라서 $R - kS^{k-1} = N \circ R'$인, $S$와 $N$의 다항식 $R'$이 있다. $N \circ R'$은 멱영사상이고 $kS^{k-1}$은 대각화 가능이며 둘은 교환하므로 $R$의 대각화 가능 부분은 $kS^{k-1}$이다. $T$가 가역이면 $0$은 $T$의 고윳값이 아니고, $S$의 고윳값은 $T$의 고윳값과 같으므로(조르당–슈발레 분해의 (3)의 (ii)) $S$는 단사이다. $k \ne 0$이므로 $kS^{k-1}$도 단사이고 $0$은 그 고윳값이 아니다. 따라서 $0$은 $R$의 고윳값도 아니고, $R$은 가역이다.

$i_V$는 대각화 가능이고, $T^k = i_V$이면 $T$는 가역이므로 뒤의 말이 따른다.

**3.** $V = \mathbb{C}^2$이고 $Te_1 = 0$, $Te_2 = e_1$이라 하자. $T^2 = o$는 대각화 가능이지만, $T \ne o$는 멱영사상이므로 대각화 가능이 아니다(교환하는 사상의 (5)의 (i)).
:::

:::exercise[기약으로 작용하는 리 대수의 두 조각]
$V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $V \ne \{0_V\}$이며, $M$이 $V$에 기약으로 작용하는 $L(V, V)$의 부분 리 대수라 하자.
$$
\begin{aligned}
M_0 &= \{T \in M : \operatorname{tr} T = 0\}, \\
C &= M \cap \operatorname{span}_{\mathbb{C}}(i_V)
\end{aligned}
$$
로 둔다.

1. $M$이 아이디얼 $M_0$, $C$의 직합임을 보여라.
2. $M_0$이 반단순이고 $[M, M] = M_0$임을 보여라.
3. $V$에 기약으로 작용한다는 가정을 빼면 1이 거짓임을 $V = \mathbb{C}^2$에서 보여라.
:::

:::solution
"기약 작용의 (n)"은 [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 번호이다.

**1.** 괄호의 대각합은 $0$이므로([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)) $[M, M] \subseteq M_0$이고 $M_0$은 아이디얼이다. $C$의 원소는 $M$의 모든 원소와 교환하므로 $C$도 아이디얼이다. $n = \dim_{\mathbb{C}} V \ge 1$이라 하면 $\operatorname{tr}(c\, i_V) = nc$이므로 $M_0 \cap C = \{o\}$이다.

$i_V \in M$이면 모든 $T \in M$에서
$$
T = \Bigl(T - \tfrac{\operatorname{tr} T}{n} i_V\Bigr) + \tfrac{\operatorname{tr} T}{n} i_V
$$
이고 두 항은 $M_0$과 $C$에 속한다. $i_V \notin M$이면 $C = \{o\}$이고, 기약 작용의 (3)에 의해 $M$은 반단순이다. [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (4)의 (i)에 의해 $M = [M, M] \subseteq M_0$이므로 $M = M_0$이다. 어느 경우에도 $M = M_0 + C$이다.

**2.** $U$가 $M_0$의 모든 원소에 대하여 불변인 $V$의 부분공간이면, $U$는 스칼라 사상에 대해서도 불변이므로 $M = M_0 + C$의 모든 원소에 대하여 불변이다. 따라서 $U$는 $\{0_V\}$이거나 $V$이고, $M_0$은 $V$에 기약으로 작용한다. $M_0$의 원소의 대각합은 모두 $0$이므로 기약 작용의 (3)에 의해 $M_0$은 반단순이다. 단순 아이디얼로의 분해의 (4)의 (i)에 의해
$$
M_0 = [M_0, M_0] \subseteq [M, M] \subseteq M_0
$$
이므로 $[M, M] = M_0$이다. $n = 1$이면 $M_0 = \{o\}$이고 이것도 맞다.

**3.** $M = \operatorname{span}_{\mathbb{C}}(T)$, $Te_1 = e_1$, $Te_2 = 0$이라 하자. $M$은 $1$차원이므로 부분 리 대수이다. $\operatorname{tr}(cT) = c$이므로 $M_0 = \{o\}$이고, $cT$가 스칼라 사상인 것은 $c = 0$일 때뿐이므로 $C = \{o\}$이다. $M_0 + C \ne M$이다.
:::

:::exercise[킬링 형식으로 쓴 근기]
$L$이 $\mathbb{C}$ 위의 유한차원 리 대수라 하자. 직교여공간은 $\operatorname{Kil}_L$에 관한 것이다.

1. $a \in \operatorname{Rad} L \cap [L, L]$이면, $L$의 모든 표현 $(V, \sigma)$와 모든 $x \in L$에서 $\operatorname{tr}(\sigma(a) \circ \sigma(x)) = 0$임을 $\dim_{\mathbb{C}} V$에 관한 귀납법으로 보여라.
2. $\operatorname{Rad} L = [L, L]^\perp$임을 보여라.
3. $L = \mathfrak{gl}_n(\mathbb{C})$에서 $[L, L]^\perp$를 킬링 형식의 식으로 직접 구하여 2를 확인하라. $[\mathfrak{gl}_n(\mathbb{C}), \mathfrak{gl}_n(\mathbb{C})] = \mathfrak{sl}_n(\mathbb{C})$라는 것도 보여라.
:::

:::solution
**1.** $V = \{0_V\}$이면 대각합은 $0$이다. $\dim_{\mathbb{C}} V \ge 1$이고 차원이 더 작은 표현에서 성립한다고 하자. $(V, \sigma)$가 기약이면 [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (1)에 의해 $\sigma(a) = o$이므로 성립한다. 기약이 아니면 $\{0_V\}$도 $V$도 아닌 $\sigma$-불변 부분공간 $U$가 있다. $\sigma(a) \circ \sigma(x)$를 $U$로 제한한 것은 부분표현 $U$에서, $V/U$에 유도하는 사상은 $x$를 $\sigma(x)$가 $V/U$에 유도하는 사상으로 보내는 표현에서 만든 같은 꼴의 합성이다. 귀납 가정에 의해 둘의 대각합은 $0$이고, [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (2)에 의해 $V$에서의 대각합도 $0$이다.

**2.** *$\operatorname{Rad} L \subseteq [L, L]^\perp$.* $r \in \operatorname{Rad} L$이고 $x, y \in L$이면 $\operatorname{Kil}_L$이 불변이므로
$$
\begin{aligned}
\operatorname{Kil}_L(r, [x, y]) &= \operatorname{Kil}_L([r, x], y)
\end{aligned}
$$
이다. $[r, x] \in \operatorname{Rad} L \cap [L, L]$이므로 딸림 표현에 1을 쓰면 이 값은 $0$이다.

*$[L, L]^\perp \subseteq \operatorname{Rad} L$.* $J = [L, L]^\perp$라 하자. [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (3)에 의해 $J$는 $L$의 아이디얼이다. $x \in [J, J]$이고 $y \in J$이면 $x \in [L, L]$이므로 $\operatorname{Kil}_L(x, y) = 0$이고, 그 항목의 (4)에 의해 $\operatorname{Kil}_J(x, y) = 0$이다. [[cartan-criterion-for-solvability|가해성의 카르탕 판정법]]의 (1)에 의해 $J$는 가해이고, 가해 아이디얼이므로 $J \subseteq \operatorname{Rad} L$이다.

**3.** 괄호의 대각합은 $0$이므로 $[\mathfrak{gl}_n(\mathbb{C}), \mathfrak{gl}_n(\mathbb{C})] \subseteq \mathfrak{sl}_n(\mathbb{C})$이다. $\mathfrak{sl}_n(\mathbb{C})$는 반단순이므로(기약으로 작용하는 리 대수의 근기의 (5)) [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (4)의 (i)에 의해 $\mathfrak{sl}_n(\mathbb{C}) = [\mathfrak{sl}_n(\mathbb{C}), \mathfrak{sl}_n(\mathbb{C})]$이고, 이것은 왼쪽에 포함된다. 따라서 둘은 같다.

$B \in \mathfrak{sl}_n(\mathbb{C})$이면 불변 형식과 킬링 형식의 (8)에 의해
$$
\operatorname{Kil}_L(A, B) = 2n\operatorname{tr}(AB)
$$
이다. $A = (a_{j,k})$가 $[L, L]^\perp$에 속하면, $j \ne k$일 때 $B = E_{j,k}$로 두어 $a_{k,j} = 0$, $B = E_{j,j} - E_{k,k}$로 두어 $a_{j,j} = a_{k,k}$를 얻는다. 곧 $A \in \operatorname{span}_{\mathbb{C}}(I_n)$이다. 거꾸로 $\operatorname{tr}(I_nB) = 0$이다. 따라서 $[L, L]^\perp = \operatorname{span}_{\mathbb{C}}(I_n)$이고, 이것은 $\operatorname{Rad} \mathfrak{gl}_n(\mathbb{C})$이다.
:::

:::exercise[ad-멱영인 원소의 세 판정]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $x \in L$이라 하자. 직교여공간은 $\operatorname{Kil}_L$에 관한 것이다.

1. $\operatorname{Ran} \operatorname{ad}(x) = C_L(x)^\perp$임을 보여라.
2. 다음 셋이 서로 동치임을 보여라.
   - (가) $x$는 ad-멱영이다.
   - (나) 모든 $y \in C_L(x)$에서 $\operatorname{Kil}_L(x, y) = 0$이다.
   - (다) $[h, x] = 2x$인 $h \in L$이 있다.
3. 반단순이라는 가정을 빼면 (가)와 (나)가 성립해도 (다)가 거짓일 수 있음을 보여라.
:::

:::solution
**1.** $y, w \in L$이면 $\operatorname{Kil}_L([x, y], w) = -\operatorname{Kil}_L([y, x], w) = -\operatorname{Kil}_L(y, [x, w])$이다. $w \in (\operatorname{Ran} \operatorname{ad}(x))^\perp$인 것은 정확히 모든 $y$에서 이 값이 $0$일 때이고, $\operatorname{Kil}_L$이 비퇴화이므로([[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)) 정확히 $[x, w] = 0_L$일 때이다. 곧 $(\operatorname{Ran} \operatorname{ad}(x))^\perp = C_L(x)$이다. 양쪽의 직교여공간을 취하면 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (1)의 (iii)에 의해 문제의 등식을 얻는다.

**2.** *(가)이면 (나)이다.* $y \in C_L(x)$이면 $\operatorname{ad}(x)$와 $\operatorname{ad}(y)$는 교환한다. $\operatorname{ad}(x)$가 멱영사상이므로 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (5)의 (iii)에 의해 $\operatorname{ad}(x) \circ \operatorname{ad}(y)$도 멱영사상이고, 그 대각합은 $0$이다([[engel-theorem|엥겔 정리]]의 (3)).

*(나)이면 (다)이다.* (나)는 $x \in C_L(x)^\perp$라는 말이므로 1에 의해 $x = [x, y]$인 $y \in L$이 있다. $h = -2y$로 두면 $[h, x] = 2[x, y] = 2x$이다.

*(다)이면 (가)이다.* $D = \operatorname{ad}(h)$, $N = \operatorname{ad}(x)$라 하면 $[D, N] = \operatorname{ad}([h, x]) = 2N$이다. 모든 자연수 $k$에서 $[D, N^k] = 2kN^k$이다. $k$에서 성립하면
$$
\begin{aligned}
[D, N^{k+1}] &= [D, N^k] \circ N \\
&\quad + N^k \circ [D, N] \\
&= 2(k + 1)N^{k+1}
\end{aligned}
$$
이기 때문이다. 모든 $k$에서 $N^k \ne o$이면 $N^k$은 유한차원 벡터공간 $L(L, L)$ 위의 선형사상 $\operatorname{ad}(D)$의 고윳값 $2k$에 속하는 고유벡터이다. 그러면 $\operatorname{ad}(D)$의 서로 다른 고윳값이 끝없이 많아 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (iii)에 어긋난다. 따라서 $N$은 멱영사상이다.

$x = 0_L$이면 셋이 모두 성립한다($h = 0_L$).

**3.** $L = \mathfrak{n}_3(\mathbb{C})$이고 $x$가 $(1, 2)$ 성분만 $1$이고 나머지가 $0$인 행렬이라 하자. $L$은 멱영 리 대수이므로 $x$는 ad-멱영이고, $\operatorname{Kil}_L$의 모든 값이 $0$이므로([[cartan-criterion-for-solvability|가해성의 카르탕 판정법]]의 (3)) (나)도 성립한다. 그런데 $L$의 두 원소의 괄호는 $(1, 3)$ 성분만 $0$이 아닐 수 있으므로 $[h, x] = 2x$인 $h \in L$은 없다.
:::
