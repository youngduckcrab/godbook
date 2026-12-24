---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-24
---

:::exercise[세 이론에서 양화사 하나 없애기]
다음 논리식과 주어진 이론에서 동치인 양화사 없는 논리식을 하나씩 구하라.

1. $T_{\mathrm{dlo}}$에서 $\exists x_3 (x_3 \mathrel{\dot{<}} x_1 \land \neg\, x_3 \mathrel{\dot{<}} x_2)$
2. $T_{\mathrm{dlo}}$에서 $\forall x_3 (x_1 \mathrel{\dot{<}} x_3 \to x_2 \mathrel{\dot{<}} x_3)$
3. $T_{\mathrm{rg}}$에서 $\exists x_3 (x_1 \mathrel{\tilde{R}} x_3 \land \neg\, x_2 \mathrel{\tilde{R}} x_3)$
4. $T_{\mathrm{suc}}$에서 $\exists x_3 (\dot{s}\dot{s} x_3 \doteq x_1 \land \neg\, \dot{s} x_3 \doteq x_2)$
5. $T_{\mathrm{suc}}$에서 $\exists x_3 (\neg\, \dot{s} x_3 \doteq x_1 \land \neg\, x_3 \doteq x_2)$
:::

:::solution
$x_1$, $x_2$의 값을 $a$, $b$로 쓴다.

**(1)** $x_2 \mathrel{\dot{<}} x_1$이다. 조건은 $b \preceq c \prec a$인 $c$가 있다는 것이다. 있으면 $b \prec a$이고, $b \prec a$이면 $c = b$가 조건을 만족한다.

**(2)** $\neg\, x_1 \mathrel{\dot{<}} x_2$이다. $b \preceq a$이면 $a \prec c$인 모든 $c$에서 $b \prec c$이다. $a \prec b$이면 조밀하므로 $a \prec c \prec b$인 $c$가 있고, 이 $c$에서 조건이 깨진다.

**(3)** $\neg\, x_1 \doteq x_2$이다. $a = b$이면 그런 원소가 없다. $a \ne b$이면 [[quantifier-elimination-for-orders-and-graphs|조밀 순서와 라도 그래프의 양화사 제거]]의 (2)의 (ii)를 $I = \{1\}$, $J = \{2\}$에 써서 $a$와 인접하고 $b$와 인접하지 않는 원소를 얻는다.

**(4)** $\neg\, x_1 \doteq \dot{s} x_2$이다. $\dot{s}$의 해석을 $u$라 하면 $u$는 전단사이므로 $u(u(c)) = a$인 $c$가 정확히 하나 있다. 이 $c$에서 $u(c) = b$인 것은 $u$가 단사이므로 정확히 $u(u(c)) = u(b)$일 때, 곧 $a = u(b)$일 때이다.

**(5)** $\top$이다. $u(c) = a$인 $c$는 하나뿐이고 $c = b$인 것도 하나뿐이다. $T_{\mathrm{suc}}$의 모형에서는 $b, u(b), u(u(b)), \dots$이 서로 다르므로 정의역이 무한집합이고, 두 원소를 피한 $c$가 있다.
:::

:::exercise[처음이 있는 다음 수 함수]
정의역이 $\mathbb{Z}_{\ge 0}$이고 $\dot{s}$의 해석이 $a$에서 값이 $a + 1$인 함수인 $\{\dot{s}\}$-구조를 $\mathfrak{M}$이라 하자.

1. $\operatorname{Th}(\mathfrak{M})$이 양화사를 제거하지 않음을, 원자 논리식인 $1$-논리식을 똑같이 만족하는 두 원소를 들어 보여라.
2. $B = \mathbb{N}$이 $\mathfrak{M}$의 부분구조의 정의역이고 $\mathfrak{M}[B] \cong \mathfrak{M}$이지만 $\mathfrak{M}[B]$가 $\mathfrak{M}$의 초등 부분구조가 아님을 보여라. 이것으로 (1)을 다시 증명하라.
3. 상수 기호 $\dot{0}$을 더하여 $0$으로 해석한 $\{\dot{0}, \dot{s}\}$-구조를 $\mathfrak{M}_0$이라 하자. $\exists x_2\, \dot{s} x_2 \doteq x_1$이 $\operatorname{Th}(\mathfrak{M}_0)$에서 어떤 양화사 없는 $1$-논리식과 동치인지 구하고, (1)과 (2)의 논법이 $\mathfrak{M}_0$에는 왜 통하지 않는지 설명하라.
:::

:::solution
**(1)** $1$-항은 $\dot{s}^k x_1$ 꼴뿐이므로 원자 논리식인 $1$-논리식은 $\bot$과 $\dot{s}^k x_1 \doteq \dot{s}^l x_1$ 꼴이다. 뒤의 것은 모든 원소에서 $k = l$일 때 참이고 $k \ne l$일 때 거짓이다. 그래서 $0$과 $1$은 이 논리식들을 똑같이 만족한다. 그런데 $\exists x_2\, \dot{s} x_2 \doteq x_1$은 $1$에서 성립하고 $0$에서 성립하지 않는다. [[quantifier-elimination|양화사 제거]]의 (4)에 의해 $\operatorname{Th}(\mathfrak{M})$은 양화사를 제거하지 않는다.

**(2)** $\mathbb{N}$은 공집합이 아니고 $1$을 더하는 함수에 대해 닫혀 있으므로 [[substructure|부분구조와 매장]]의 (1)에 의해 부분구조의 정의역이다. $a$에 $a + 1$을 대응시키는 함수 $\mathbb{Z}_{\ge 0} \to \mathbb{N}$은 전단사이고 다음 수를 다음 수로 보내므로 $\mathfrak{M}$에서 $\mathfrak{M}[B]$로의 동형사상이다. 논리식 $\exists x_2\, \dot{s} x_2 \doteq x_1$은 $1$에서, $\mathfrak{M}$에서는 $0$이 있어 성립하고 $\mathfrak{M}[B]$에서는 성립하지 않는다. 따라서 초등 부분구조가 아니다.

$\mathfrak{M}[B]$는 $\mathfrak{M}$과 동형이므로 $\operatorname{Th}(\mathfrak{M})$의 모형이다. 이 이론이 양화사를 제거한다면 양화사 제거의 (5)의 (ii)에 의해 모형의 부분구조인 모형은 초등 부분구조여야 하는데, 방금 본 것과 어긋난다.

**(3)** $\neg\, x_1 \doteq \dot{0}$이다. $\mathfrak{M}_0$에서 문장 $\forall x_1 (\exists x_2\, \dot{s} x_2 \doteq x_1 \leftrightarrow \neg\, x_1 \doteq \dot{0})$이 참이므로 양화사 제거의 (1)의 (i)에 의해 두 논리식은 $\operatorname{Th}(\mathfrak{M}_0)$에서 동치이다.

이 언어에서는 $x_1 \doteq \dot{0}$이 원자 논리식이어서 $0$과 $1$이 원자 논리식을 똑같이 만족하지 않는다. 또 $\mathbb{N}$은 $\dot{0}$의 해석 $0$을 원소로 갖지 않으므로 $\mathfrak{M}_0$의 부분구조의 정의역이 아니다. 이것은 두 논법이 막힌다는 것이고, $\operatorname{Th}(\mathfrak{M}_0)$이 양화사를 제거한다는 증명은 아니다.
:::

:::exercise[두 쪽으로 갈린 무한 그래프]
$P$와 $Q$가 서로소이고 공집합이 아닌 집합일 때, 꼭짓점 집합이 $P \cup Q$이고 변이 정확히 $P$의 원소 하나와 $Q$의 원소 하나로 된 쌍 전체인 그래프를 $L_{\mathrm{gr}}$-구조로 본 것을 $\mathfrak{B}(P, Q)$로 쓰자. $T$를 "모형이 정확히, $P$와 $Q$가 무한집합인 $\mathfrak{B}(P, Q)$와 동형인 구조"인 $L_{\mathrm{gr}}$-이론이라 하자.

1. 그런 $T$를 하나 적어라.
2. $T$가 양화사를 제거하고 모든 문장을 가름을 보여라.
3. $T$에서 $\exists x_3 (x_1 \mathrel{\tilde{R}} x_3 \land x_2 \mathrel{\tilde{R}} x_3)$과 동치인 양화사 없는 $2$-논리식을 구하라.
4. $P$의 원소가 세 개이고 $Q$가 무한집합이면 $\operatorname{Th}(\mathfrak{B}(P, Q))$는 양화사를 제거하지 않음을 보여라.
:::

:::solution
**(1)** $T_{\mathrm{gr}}$에 다음을 더한다. 첫째, 인접하지 않는다는 관계가 추이적이라는 문장이다.
$$
\begin{aligned}
&\forall x_1 \forall x_2 \forall x_3 \bigl((\neg\, x_1 \mathrel{\tilde{R}} x_2 \\
&\quad \land \neg\, x_2 \mathrel{\tilde{R}} x_3) \to \neg\, x_1 \mathrel{\tilde{R}} x_3\bigr)
\end{aligned}
$$
둘째, 서로 인접한 세 원소가 없다는 문장이다. 셋째, 자연수 $k$마다 "모든 $x_1$에 대하여 $x_1$과 인접한 서로 다른 원소가 $k$개 있다"는 문장이다.

$T_{\mathrm{gr}}$의 모형에서 인접하지 않는다는 관계는 반사적이고 대칭적이므로, 첫째 문장이 참이면 동치관계이다. 서로 다른 동치류의 원소는 인접한다. 셋째 문장에 의해 동치류는 둘 이상이고, 둘째 문장에 의해 셋 이상일 수 없다. 두 동치류를 $P$, $Q$라 하면 구조는 $\mathfrak{B}(P, Q)$이고, 한쪽의 원소와 인접한 원소 전체가 다른 쪽이므로 셋째 문장에 의해 $P$와 $Q$는 무한집합이다. 거꾸로 $P$와 $Q$가 무한집합이면 $\mathfrak{B}(P, Q)$에서 이 문장들은 모두 참이다.

**(2)** $L_{\mathrm{gr}}$은 유한집합이고 함수 기호가 없으므로 [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (4)의 (ii)를 쓴다. $\mathfrak{B}(P, Q)$와 $\mathfrak{B}(P', Q')$이 $T$의 모형이고, 길이 $n$인 열 $\vec{a}$, $\vec{a}'$이 원자 논리식인 $n$-논리식을 똑같이 만족하며, $b$가 앞 모형의 원소라 하자.

$b = a_i$인 $i$가 있으면 $b' = a'_i$로 둔다. 그렇지 않고 $n = 0$이면 $b'$을 아무 원소로 둔다. 원자 논리식인 $1$-논리식 $\bot$, $x_1 \doteq x_1$, $x_1 \mathrel{\tilde{R}} x_1$의 참은 모든 원소에서 같다. 그렇지 않고 $n \ge 1$이면, $b$가 $a_1$과 인접할 때는 $a'_1$의 반대쪽에서, 인접하지 않을 때는 $a'_1$과 같은 쪽에서 $a'_1, \dots, a'_n$과 다른 원소를 $b'$으로 잡는다. 두 쪽이 모두 무한집합이므로 있다. $b$와 $a_i$가 인접하는 것은 정확히 "$b$와 $a_1$이 인접한다"와 "$a_1$과 $a_i$가 인접한다" 가운데 하나만 성립할 때이고, $b'$과 $a'_i$에서도 같다. 따라서 $\vec{a} \frown \langle b \rangle$와 $\vec{a}' \frown \langle b' \rangle$은 원자 논리식인 $(n+1)$-논리식을 똑같이 만족한다.

그러므로 $T$는 양화사를 제거한다. 상수 기호가 없으므로 [[quantifier-elimination|양화사 제거]]의 (6)의 (ii)에 의해 모든 문장을 가른다.

**(3)** $\neg\, x_1 \mathrel{\tilde{R}} x_2$이다. 두 원소가 같은 쪽에 있으면(같은 원소일 때도) 반대쪽의 원소가 둘 모두와 인접한다. 다른 쪽에 있으면 둘 모두와 인접한 원소가 없다.

**(4)** $p \in P$, $q \in Q$를 잡으면 (2)에서 본 대로 $\langle p \rangle$와 $\langle q \rangle$는 원자 논리식인 $1$-논리식을 똑같이 만족한다. "$x_1$과 다르고 인접하지 않은 서로 다른 원소가 세 개 있다"를 적은 $1$-논리식은 $q$에서 성립하고, $P$의 원소가 셋뿐이므로 $p$에서 성립하지 않는다. 양화사 제거의 (4)에 의해 양화사를 제거하지 않는다.
:::

:::exercise[유리수의 순서에서 정의가능한 집합 세기]
$(\mathbb{Q}, \le)$를 $L_<$-구조로 본 것을 $\mathfrak{Q}$라 하고, $S \subseteq \mathbb{Q}$가 원소를 $k$개 갖는 유한집합이라 하자($k \ge 0$).

1. $\mathfrak{Q}$에서 $S$ 위에서 정의가능한 $\mathbb{Q}$의 부분집합의 개수가 정확히 $2^{2k+1}$임을 보여라.
2. $S = \{0\}$일 때 여덟 개를 모두 적어라.
3. $S = \{0, 1\}$ 위에서 $\{\frac12\}$과 $\{q \in \mathbb{Q} : q < \frac12\}$이 정의가능한지 정하라.
:::

:::solution
**(1)** $S$의 원소를 $s_1 < \cdots < s_k$라 하자. $\mathbb{Q}$는 $k$개의 집합 $\{s_i\}$와, $S$가 나누는 $k + 1$개의 집합
$$
\begin{gathered}
\{q : q < s_1\}, \\
\{q : s_i < q < s_{i+1}\} \quad (1 \le i < k), \\
\{q : s_k < q\}
\end{gathered}
$$
으로 나뉜다($k = 0$이면 $\mathbb{Q}$ 하나이다). 이 $2k + 1$개의 집합을 조각이라 하자. 조각은 공집합이 아니고 서로 겹치지 않으며 합집합이 $\mathbb{Q}$이다.

조각은 $x_1 \doteq x_2$나 $x_1$과 매개변수 사이의 부등식 한두 개로 정의되므로 $S$ 위에서 정의가능하다. [[definable-set|정의가능한 집합]]의 (1)의 (i)에 의해 조각 몇 개의 합집합도 그러하고, 이런 합집합은 $2^{2k+1}$개이다.

거꾸로 $Y \subseteq \mathbb{Q}$가 $S$ 위에서 정의가능하고 $a \in Y$라 하자. $a$와 같은 조각의 원소 $b$를 잡는다. 두 열 $\langle s_1, \dots, s_k, a \rangle$과 $\langle s_1, \dots, s_k, b \rangle$은 같은 순서로 놓여 있으므로 [[cantor-theorem-on-countable-dense-orders|가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리]]의 (3)에 의해 모든 $s_i$를 고정하고 $a$를 $b$로 보내는 순서동형사상 $H$가 있고, 이것은 $\mathfrak{Q}$의 자기동형사상이다. 정의가능한 집합의 (4)의 (ii)에 의해 $H(Y) = Y$이므로 $b \in Y$이다. 따라서 $Y$는 조각 몇 개의 합집합이다.

**(2)** 조각은 음수 전체 $\mathbb{Q}_{<0}$, $\{0\}$, 양수 전체 $\mathbb{Q}_{>0}$이다. 여덟 집합은
$$
\begin{gathered}
\emptyset, \quad \mathbb{Q}_{<0}, \quad \{0\}, \quad \mathbb{Q}_{>0}, \\
\mathbb{Q}_{<0} \cup \{0\}, \quad \{0\} \cup \mathbb{Q}_{>0}, \\
\mathbb{Q} - \{0\}, \quad \mathbb{Q}
\end{gathered}
$$
이다.

**(3)** 둘 다 정의가능하지 않다. $S = \{0, 1\}$의 조각 가운데 $\{q : 0 < q < 1\}$은 $\frac12$을 원소로 갖지만 $\{\frac12\}$에 포함되지 않는다. $\{q : q < \frac12\}$은 이 조각의 원소 $\frac14$을 갖고 $\frac34$은 갖지 않는다. (1)에 의해 두 집합은 조각의 합집합이 아니므로 $S$ 위에서 정의가능하지 않다. $\frac12$을 매개변수로 더하면 정의가능하다.
:::

:::exercise[다음 수 함수로 정의할 수 없는 것]
1. $T_{\mathrm{suc}}$의 모든 모형이 최소인 구조임을 보여라.
2. $\mathfrak{Z}$를 정의역이 $\mathbb{Z}$이고 $\dot{s}$의 해석이 $1$을 더하는 함수인 $\{\dot{s}\}$-구조라 하자. $\mathfrak{Z}$에서 짝수 전체의 집합과 순서 $\{\langle a, b \rangle : a < b\}$가 정의가능하지 않음을 보여라. 매개변수를 써도 된다.
3. $a$에 $-a$를 대응시키는 함수 $\mathbb{Z} \to \mathbb{Z}$도 $\mathfrak{Z}$에서 정의가능하지 않음을 보여라.
:::

:::solution
**(1)** $\mathfrak{M}$이 정의역이 $D$이고 $\dot{s}$의 해석이 $u$인 $T_{\mathrm{suc}}$의 모형이라 하자. $a \in D$이면 $a, u(a), u(u(a)), \dots$이 서로 다르므로 $D$는 무한집합이다. $Y \subseteq D$가 정의가능하다고 하자. [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (5)와 [[definable-set|정의가능한 집합]]의 (6)에 의해 $Y$는 양화사 없는 $(1 + k)$-논리식과 $\vec{c} = \langle c_1, \dots, c_k \rangle$로 정의된다. 이 논리식에 나오는 원자 논리식은 $\bot$이거나 두 항 $\dot{s}^p x_i$, $\dot{s}^q x_j$의 $\doteq$이다. $x_2, \dots, x_{k+1}$의 값을 $\vec{c}$로 정하면, $x_1$이 두 항에 모두 나오거나 하나도 나오지 않는 원자 논리식의 참은 $x_1$의 값과 무관하다. $x_1$이 한쪽에만 나오면 $u^p(a) = u^q(c_j)$ 꼴이고, $u$가 단사이므로 이것을 만족하는 $a$는 많아야 하나이다.

이런 $a$를 모두 모으면 유한집합 $F$이고, $D - F$의 원소에서는 원자 논리식의 참이 모두 같다. 그러면 $D - F$는 $Y$에 포함되거나 $Y$와 만나지 않는다. 앞의 경우에는 $D - Y$가, 뒤의 경우에는 $Y$가 유한집합이다.

**(2)** 짝수 전체의 집합도 그 여집합도 무한집합이므로 (1)에 의해 정의가능하지 않다. 순서가 정의가능하다면 정의가능한 집합의 (1)의 (iii)과 (v)에 의해 $\{b \in \mathbb{Z} : 0 < b\}$도 정의가능하다. 이 집합도 그 여집합도 무한집합이므로 모순이다.

**(3)** 정의가능하다고 하자. (1)에서와 같이 양화사 없는 $(2 + k)$-논리식 $A$와 $\vec{c}$가 $\{\langle a, -a \rangle : a \in \mathbb{Z}\}$를 정의한다. $A$에 나오는 원자 논리식을 $x_1$, $x_2$의 값 $a$, $b$에 대한 조건으로 읽으면, 언제나 참이거나 언제나 거짓인 것을 빼고
$$
a = r, \quad b = r, \quad b - a = r
$$
꼴뿐이다($r$은 원자 논리식마다 정해진 정수이다). 나오는 $r$은 유한 개이므로, 그 절댓값이 모두 $a - 1$보다 작은 자연수 $a$를 잡는다. 두 열 $\langle a, -a \rangle$와 $\langle a, -a + 1 \rangle$에서 $a$, $-a$, $-a + 1$, $-2a$, $-2a + 1$의 절댓값은 모두 $a - 1$ 이상이므로 이 조건들은 모두 거짓이다. 그래서 $A$의 참이 두 열에서 같다. 그런데 앞의 열만 함수의 그래프에 들므로 모순이다.
:::

:::exercise[함수 기호 하나로 순서최소성이 깨지는 경우]
언어 $L = \{\dot{<}, f\}$에서 $f$는 한 자리 함수 기호이다.

1. 정의역이 $\mathbb{Q}$이고 $\dot{<}$를 보통의 순서로, $f$를 $q$에 $q^2$을 대응시키는 함수로 해석한 구조는 순서최소가 아님을 보여라.
2. 정의역이 $\mathbb{R}$이고 $\dot{<}$를 보통의 순서로, $f$를 정수 $a$에서 값이 $a$이고 그 밖의 실수에서 값이 $0$인 함수로 해석한 구조는 순서최소가 아님을 보여라.
3. $L_0 \subseteq L_1$이 $\dot{<}$를 원소로 갖는 두 언어이고 $\mathfrak{M}$이 순서최소인 $L_1$-구조이면, $\mathfrak{M}$의 $L_0$으로의 축소도 순서최소임을 보여라. (1), (2)의 구조와 견주어 거꾸로는 성립하지 않음을 설명하라.
:::

:::solution
**(1)** $X = \{q \in \mathbb{Q} : q^2 < 2\}$는 $f(x_1) \mathrel{\dot{<}} x_2$와 매개변수 $2$로 정의된다. $0 \in X$이고, $q \ge 2$이면 $q^2 \ge 4$이므로 $X$는 $2$를 상계로 갖는다. 구조가 순서최소라면 [[minimal-and-order-minimal-structures|최소인 구조와 순서최소인 구조]]의 (6)의 (i)에 의해 $X$는 $\mathbb{Q}$에서 상한 $s$를 갖는다. $X$는 $-\sqrt2$와 $\sqrt2$ 사이의 유리수 전체이고, $\sqrt2$는 유리수가 아니므로([[sqrt2-is-irrational|√2는 무리수이다]]) $s \ne \sqrt2$이다. $0 \in X$이므로 $s \ge 0$이다. $s < \sqrt2$이면 [[rationals-are-dense|유리수의 조밀성]]에 의해 $s < r < \sqrt2$인 유리수 $r$이 있고, $r \in X$이므로 $s$가 상계라는 데 어긋난다. $s > \sqrt2$이면 $\sqrt2 < r < s$인 유리수 $r$이 $s$보다 작은 상계이므로 역시 모순이다.

**(2)** 논리식 $f(x_1) \doteq x_1$이 정의하는 집합은 $\mathbb{Z}$이다. 정수가 아닌 실수 $a$는 $0$이 아니므로 $f(a) = 0 \ne a$이다. $\mathbb{Z}$는 무한집합이지만, $\mathbb{R}$의 무한집합인 열린구간은 서로 다른 두 실수와 그 사이의 실수를 모두 품으므로 정수가 아닌 실수를 품는다. 그래서 $\mathbb{Z}$는 그런 구간을 포함하지 않고, 최소인 구조와 순서최소인 구조의 (6)의 (ii)에 의해 구조는 순서최소가 아니다.

**(3)** 축소에서 $\dot{<}$의 해석은 그대로이므로 $D$ 위의 같은 전순서의 엄격한 부분이다. $Y$가 축소에서 $L_0$-논리식 $A$와 매개변수 $\vec{c}$로 정의되면 $A$는 $L_1$-논리식이고, [[formula-with-parameters|원소를 넣은 논리식]]의 (9)의 (i)에 의해 $\mathfrak{M}$에서도 같은 $A$와 $\vec{c}$가 $Y$를 정의한다. $\mathfrak{M}$이 순서최소이므로 $Y \in \mathcal{U}(D, \preceq)$이다.

거꾸로는 성립하지 않는다. (1), (2)의 구조를 $L_<$로 축소한 것은 $(\mathbb{Q}, \le)$, $(\mathbb{R}, \le)$를 $L_<$-구조로 본 것이고 최소인 구조와 순서최소인 구조의 (4)에 의해 순서최소이지만, $f$를 더한 구조는 순서최소가 아니다. 기호를 더하면 정의가능한 집합이 늘어날 수 있다.
:::

:::exercise[경우를 나누어 결정하기]
$L \subseteq L_A$인 언어이고 $T$가 $L$-이론이라 하자.

1. $r \ge 1$이고 $B_1, \dots, B_r$이 $L$-문장이며 $T \models B_1 \lor \cdots \lor B_r$이라 하자. $T$가 결정가능하고, $T \cup \{B_i\}$가 모든 $i$에서 모든 $L$-문장을 가르면 $\Theta^L_T$가 결정가능 집합임을 보여라. $T$가 모든 문장을 가를 것은 가정하지 않는다.
2. 원소가 둘 이상인 조밀한 전순서집합 모두에서 참인 $L_<$-문장의 괴델 수 전체의 집합이 결정가능함을 보여라. 이 문장들은 $L_<$-문장을 모두 가르는가?
:::

:::solution
**(1)** [[decidable-theory-in-a-sublanguage|부분 언어의 이론의 결정가능성]]의 (5)의 (i)에 의해 $T \cup \{B_i\}$는 결정가능하고, 가정에 의해 모든 $L$-문장을 가르므로 같은 항목의 (3)에 의해 $\Theta^L_{T \cup \{B_i\}}$는 결정가능 집합이다. 이제
$$
\Theta^L_T = \Theta^L_{T \cup \{B_1\}} \cap \cdots \cap \Theta^L_{T \cup \{B_r\}}
$$
임을 보인다. $T \models A$이면 모든 $i$에서 $T \cup \{B_i\} \models A$이다. 거꾸로 모든 $i$에서 $T \cup \{B_i\} \models A$라 하고 $\mathfrak{M}$이 $T$의 모형이라 하자. 가정에 의해 $\mathfrak{M} \models B_i$인 $i$가 있고, $\mathfrak{M}$은 $T \cup \{B_i\}$의 모형이므로 $\mathfrak{M} \models A$이다. 따라서 $T \models A$이다. 결정가능 집합 유한 개의 교집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)와 (7)에 의해 결정가능 집합이다. $T \cup \{B_i\}$ 가운데 만족 불가능한 것이 있어도 된다. 만족 불가능한 이론도 모든 문장을 가른다.

**(2)** $T_{\mathrm{lin}}$에 "서로 다른 두 원소 사이에 원소가 있다"와 $A_{\ge 2}$를 더한 이론을 $T$라 하면, 모형은 정확히 원소가 둘 이상인 조밀한 전순서집합을 $L_<$-구조로 본 것이다. $T$는 유한집합이므로 결정가능하다. 최소 원소가 있는지와 최대 원소가 있는지에 따라 네 문장
$$
\begin{gathered}
\alpha \land \beta, \quad \alpha \land \neg \beta, \\
\neg \alpha \land \beta, \quad \neg \alpha \land \neg \beta
\end{gathered}
$$
를 만든다($\alpha$는 "최소 원소가 있다", $\beta$는 "최대 원소가 있다"이다). $T$의 모든 모형에서 이 가운데 하나가 참이다. 그 하나를 $T$에 더한 이론은 [[examples-of-dense-orders|조밀 순서의 끝점과 초등 동치]]의 (2)의 (i)에 의해 모든 문장을 가른다. (1)에 의해 $\Theta^{L_<}_T$는 결정가능 집합이고, 이것이 문제의 집합이다.

모두 가르지는 않는다. $\alpha$는 $\{q \in \mathbb{Q} : 0 \le q \le 1\}$에서 참이고 $\mathbb{Q}$에서 거짓이므로 $\alpha$도 $\neg \alpha$도 이 집합에서 따라 나오지 않는다.
:::
