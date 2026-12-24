---
written_by: Claude
status: reviewed
sources:
  - ref: zambella-creche-model-theory
    loc: "Countable models 장의 연습문제, countable.tex:376–382, 390–392"
added: 2026-12-24
---

:::exercise[복소수와 실수로 볼 때의 타입]
여섯 수
$$
\begin{gathered}
1 + i, \quad 1 - i, \quad 1 + \sqrt2, \\
1 - \sqrt2, \quad e, \quad e + 1
\end{gathered}
$$
을 $\mathbb{C}$의 원소로 보자(실수 $x$는 $\iota(x)$로 본다).

1. $L_{\mathrm{ring}}$-구조 $\mathbb{C}$에서 타입이 같은 것끼리 묶고, $T_{\mathrm{acf}} \cup \mathrm{Ch}_0$에서 고립되는 타입마다 고립시키는 논리식을 하나 적어라.
2. 여섯 수 가운데 실수 네 개를 $L_A$-구조 $\mathbb{R}$의 원소로 볼 때 타입이 같은 것이 있는지 정하라. $1 - \sqrt2$의 타입을 $T_{\mathrm{rcf}}$에서 고립시키는 논리식을 적어라.
3. $\mathbb{C}$에서 $\langle e, e + 1 \rangle$과 $\langle e + 1, e \rangle$의 타입이 같은지 정하라.
:::

:::solution
**(1)** $1 \pm i$는 $Y^2 - 2Y + 2$의 근이고 $1 \pm \sqrt2$는 $Y^2 - 2Y - 1$의 근이다. 두 이차식은 유리수 근이 없으므로 $\mathbb{Q}$ 위에서 기약이다. $e$는 초월수이고([[transcendence-of-e|e 는 초월수이다]]), $e + 1$이 대수적 수이면 $e$도 그러하므로 $e + 1$도 초월수이다. [[examples-of-types|타입의 예]]의 (4)의 (i)에 의해 묶음은
$$
\begin{gathered}
\{1 + i, 1 - i\}, \\
\{1 + \sqrt2, 1 - \sqrt2\}, \quad \{e, e + 1\}
\end{gathered}
$$
이다. 같은 항목의 (4)의 (iii)에 의해 앞의 두 타입은 고립되고 셋째는 고립되지 않는다. 앞의 두 타입은 각각 $[X_1^2 - 2X_1 + 2 = 0]$과 $[X_1^2 - 2X_1 - 1 = 0]$이 고립시킨다. 이 논리식을 만족시키는 원소는 $T_{\mathrm{acf}} \cup \mathrm{Ch}_0$의 어느 모형에서나 같은 모닉 기약 다항식의 근이어서 타입이 하나뿐이므로, [[isolated-type|고립된 타입]]의 (1)의 (다)를 쓰면 된다.

**(2)** 없다. 네 실수는 서로 다르므로 타입의 예의 (5)의 (iii)에 의해 타입이 모두 다르다. $1 - \sqrt2$의 타입은
$$
[X_1^2 - 2X_1 - 1 = 0] \land [-X_1 > 0]
$$
이 고립시킨다. $\mathbb{R}$에서 이것을 만족시키는 원소는 $1 - \sqrt2$ 하나이다($1 + \sqrt2 > 0$). $T_{\mathrm{rcf}}$는 모든 문장을 가르므로 타입의 예의 (3)을 $N = 1$에 쓰면 이 논리식을 원소로 갖는 $1$-타입은 많아야 하나이고, 그것이 $1 - \sqrt2$의 타입이다. 고립된 타입의 (1)의 (다)에 의해 이 논리식이 고립시킨다.

**(3)** 다르다. $x_2 \doteq \dot{s} x_1$은 앞의 열에서 성립하고, $e = (e + 1) + 1$이 아니므로 뒤의 열에서 성립하지 않는다. 두 성분의 타입은 (1)에 의해 모두 같지만 열의 타입은 다르다.
:::

:::exercise[다음 수의 이론의 타입]
$\mathfrak{Z}$를 정의역이 $\mathbb{Z}$이고 $\dot{s}$의 해석이 $1$을 더하는 함수인 $T_{\mathrm{suc}}$의 모형이라 하고, $\mathfrak{Z}_2$를 정의역이 $\mathbb{Z} \times \{0, 1\}$이고 $\dot{s}$의 해석이 $(a, i)$에 $(a + 1, i)$를 대응시키는 함수인 구조라 하자.

1. $\operatorname{Tp}_1(T_{\mathrm{suc}})$의 원소가 하나임을 보여라.
2. $\operatorname{Tp}_2(T_{\mathrm{suc}})$를 모두 구하고, 그 가운데 $T_{\mathrm{suc}}$에서 고립되는 것을 정하라.
3. $\mathfrak{Z}$는 원자 모형이고 $\mathfrak{Z}_2$는 아님을 보여라.
4. $\langle a \rangle$와 $\langle b \rangle$의 타입이 모두 $T_{\mathrm{suc}}$에서 고립되지만 $\langle a, b \rangle$의 타입은 고립되지 않는 원소 $a$, $b$를 $\mathfrak{Z}_2$에서 찾아라.
:::

:::solution
$T_{\mathrm{suc}}$는 [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (5)에 의해 양화사를 제거하고 모든 문장을 가른다. $T_{\mathrm{suc}}$의 모형에서 $\dot{s}$의 해석을 $u$로 쓴다. $u$는 전단사이므로 정수 $k$마다 $u^k$가 정해지고, $k \ne l$이면 $u^k(a) \ne u^l(a)$이다. [[quantifier-elimination|양화사 제거]]의 (4)에 의해 두 열의 타입이 같은 것은 원자 논리식을 똑같이 만족할 때이다.

**(1)** 원자 논리식인 $1$-논리식은 $\bot$과 $\dot{s}^p x_1 \doteq \dot{s}^q x_1$ 꼴이고, 뒤의 것은 어느 원소에서나 정확히 $p = q$일 때 참이다. 그래서 모든 원소의 타입이 같다. 모형이 있으므로 원소는 정확히 하나이다.

**(2)** 열 $\langle a, b \rangle$에서 두 변수가 모두 나오는 원자 논리식 $\dot{s}^p x_1 \doteq \dot{s}^q x_2$는 정확히 $b = u^{p-q}(a)$일 때 참이다. $b = u^k(a)$인 정수 $k$는 많아야 하나이므로, 타입은 그런 $k$가 무엇인지, 또는 그런 $k$가 없다는 것으로 정해진다. 앞의 타입을 $\tau_k$($k \in \mathbb{Z}$), 뒤의 것을 $\tau_*$라 하자. $\tau_k$는 $\mathfrak{Z}$에서 $\langle 0, k \rangle$의 타입이다. $\mathfrak{Z}_2$에서 해석은 전단사이고 되풀이해도 제자리로 돌아오지 않으므로 $\mathfrak{Z}_2$는 $T_{\mathrm{suc}}$의 모형이고, $\langle (0, 0), (0, 1) \rangle$의 타입이 $\tau_*$이다. 따라서
$$
\operatorname{Tp}_2(T_{\mathrm{suc}}) = \{\tau_k : k \in \mathbb{Z}\} \cup \{\tau_*\}
$$
이고 이들은 서로 다르다.

$k \ge 0$이면 $\dot{s}^k x_1 \doteq x_2$, $k < 0$이면 $\dot{s}^{-k} x_2 \doteq x_1$을 원소로 갖는 $2$-타입은 $\tau_k$뿐이므로 [[isolated-type|고립된 타입]]의 (1)의 (다)에 의해 $\tau_k$는 고립된다. $\mathfrak{Z}$의 두 원소 사이에는 언제나 그런 $k$가 있으므로 $\mathfrak{Z}$는 $\tau_*$를 생략한다. $T_{\mathrm{suc}}$는 모든 문장을 가르므로 고립된 타입의 (2)의 (ii)에 의해 $\tau_*$는 고립되지 않는다.

**(3)** $\mathfrak{Z}$의 원소의 길이 $n$인 열 $\langle a_1, \dots, a_n \rangle$을 잡자. $n = 0$이면 $0$-타입은 하나뿐이고 $\top$이 고립시킨다. $n \ge 1$이면 $1 < i \le n$인 $i$마다 $\langle a_1, a_i \rangle$의 타입 $\tau_{a_i - a_1}$을 고립시키는 (2)의 논리식을 $x_1$, $x_i$로 적고 모두 이은 유한 연언을 $A$라 하자. $A$를 만족시키는 $T_{\mathrm{suc}}$의 모형의 열 $\langle b_1, \dots, b_n \rangle$에서는 $b_i = u^{a_i - a_1}(b_1)$이므로 원자 논리식의 참이 모두 정해지고 타입이 하나뿐이다. 그래서 $A$가 타입을 고립시키고, [[atomic-model|원자 모형]]의 (1)의 (ii)에 의해 $\mathfrak{Z}$는 원자 모형이다. $\mathfrak{Z}_2$는 고립되지 않는 $\tau_*$를 실현하므로 같은 판정에 의해 원자 모형이 아니다.

**(4)** $\mathfrak{Z}_2$에서 $a = (0, 0)$, $b = (0, 1)$이면 $\langle a \rangle$와 $\langle b \rangle$의 타입은 (1)의 하나뿐인 $1$-타입이고 $\top$이 고립시킨다. 그러나 $\langle a, b \rangle$의 타입은 $\tau_*$이고 고립되지 않는다.
:::

:::exercise[모형이 모두 원자 모형인 이론]
$T$가 모든 문장을 가르고 정의역이 무한집합인 모형을 갖는다고 하자.

1. 다음 셋이 동치임을 보여라.
   - (가) $T$는 가산 범주적이다.
   - (나) $T$의 모든 모형이 원자 모형이다.
   - (다) 정의역이 가산인 $T$의 모든 모형이 원자 모형이다.
2. $T$의 모든 $n$-타입을 모든 $n \ge 0$에서 실현하는 원자 모형이 하나라도 있으면 $T$는 가산 범주적임을 보여라.
3. (다)의 "모든 모형"을 "어떤 모형"으로 바꾸면 (가)가 나오지 않음을 앞 문제의 $T_{\mathrm{suc}}$로 보여라.
:::

:::solution
**(1)** (가)⇒(나)는 [[ryll-nardzewski-theorem|릴–나르제프스키 정리]]의 (2)이고, (나)⇒(다)는 분명하다. (다)를 가정하고 $p$가 $T$의 $n$-타입이라 하자. [[type-of-a-tuple|타입]]의 (1)에 의해 정의역이 가산인 $T$의 어떤 모형 $\mathfrak{M}$의 열 $\vec{a}$가 $p$를 실현하고, 같은 항목의 (2)의 (iii)에 의해 $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = p$이다. $\mathfrak{M}$은 원자 모형이므로 [[atomic-model|원자 모형]]의 (1)의 (ii)에 의해 $p$는 $T$에서 고립된다. $p$와 $n$은 아무것이나 잡았으므로 릴–나르제프스키 정리의 (1)의 (나)⇒(가)에 의해 $T$는 가산 범주적이다.

**(2)** 그 모형을 $\mathfrak{M}$이라 하자. $p$가 $T$의 $n$-타입이면 $p$는 $\mathfrak{M}$의 어떤 열의 타입이고, $\mathfrak{M}$이 원자 모형이므로 $T$에서 고립된다. 모든 타입이 고립되므로 (1)에서와 같이 $T$는 가산 범주적이다.

**(3)** $T_{\mathrm{suc}}$는 모든 문장을 가르고 모형의 정의역은 모두 무한집합이다. 앞 문제의 (3)에 의해 $\mathfrak{Z}$는 정의역이 가산인 원자 모형이고, $\mathfrak{Z}_2$는 정의역이 가산이지만 원자 모형이 아니다. 그래서 (다)가 거짓이고, (1)에 의해 $T_{\mathrm{suc}}$는 가산 범주적이 아니다. 실제로 $\mathfrak{Z}$와 $\mathfrak{Z}_2$는 동형이 아니다. 원자 모형인지는 동형인 두 구조에서 같기 때문이다.
:::

:::exercise[원소 하나에서 항으로 만들 수 있는 원소의 개수]
$T$가 $L$-이론이고, 모든 문장을 가르며, 정의역이 무한집합인 모형을 갖고, 가산 범주적이라 하자.

1. 자연수 $N$이 있어, $T$의 모든 모형 $\mathfrak{M}$과 그 모든 원소 $a$에서 집합 $\{t^{\mathfrak{M}}[a] : t \text{는 } 1\text{-항}\}$의 원소가 $N$개 이하임을 보여라.
2. $K$가 무한집합인 체이면 $L_{\mathrm{ring}}$-구조 $K$의 이론 $\operatorname{Th}(K)$는 가산 범주적이 아님을 보여라.
3. $2$자리 함수 기호 하나로 된 언어에서, 정수의 덧셈을 구조로 본 것의 이론이 가산 범주적이 아님을 보여라.
:::

:::solution
**(1)** [[ryll-nardzewski-theorem|릴–나르제프스키 정리]]의 (1)의 (다)에 의해 $\operatorname{Tp}_2(T)$는 유한집합이다. 그 원소의 개수를 $N$이라 하자. $b = t^{\mathfrak{M}}[a]$와 $b'$이 집합의 서로 다른 원소이면, 논리식 $x_2 \doteq t$는 $\langle a, b \rangle$에서 성립하고 $\langle a, b' \rangle$에서 성립하지 않는다. 그래서 $b$에 $\operatorname{tp}_{\mathfrak{M}}(\langle a, b \rangle) \in \operatorname{Tp}_2(T)$를 대응시키는 함수는 이 집합에서 단사이고, 원소는 $N$개 이하이다.

**(2)** 가산 범주적이라 하고 $T = \operatorname{Th}(K)$에 (1)을 쓰자. $a \in K$, $a \ne 0$이라 하자. $1, a, a^2, \dots, a^N$은 모두 $1$-항의 값이고 (1)에 의해 서로 다른 것이 $N$개 이하이므로, $0 \le i < j \le N$이고 $a^i = a^j$인 $i$, $j$가 있다. 그러면 $a^{j-i} = 1$이고 $1 \le j - i \le N$이므로 $a^{N!} = 1$이다. 따라서 $K$의 $0$이 아닌 원소는 모두 다항식 $Y^{N!} - 1$의 근이다. 근은 많아야 $N!$개이므로 $K$가 유한집합이 되어 모순이다.

**(3)** 함수 기호를 $+$로 쓰면 $x_1$, $x_1 + x_1$, $(x_1 + x_1) + x_1$, …이 $1$-항이고, $1$에서의 값은 $1, 2, 3, \dots$으로 무한히 많다. 정의역이 무한집합이므로 (1)에 의해 이론은 가산 범주적이 아니다.
:::

:::exercise[서로 무관한 성질이 무한히 많은 이론]
서로 다른 $1$자리 관계 기호 $R_1, R_2, R_3, \dots$으로 된 언어 $L = \{R_i : i \in \mathbb{N}\}$에서, $\mathbb{N}$의 서로소인 유한 부분집합 $I$, $J$마다
$$
\exists x_1 \Bigl(\textstyle\bigwedge_{i \in I} R_i x_1 \land \bigwedge_{j \in J} \neg R_j x_1\Bigr)
$$
를 모은 이론을 $T$라 하자. $X \subseteq \mathbb{N}$에 대하여
$$
\begin{aligned}
\Psi_X = {}&\{R_i x_1 : i \in X\} \\
&\cup \{\neg R_j x_1 : j \in \mathbb{N} - X\}
\end{aligned}
$$
로 둔다.

1. $T$가 만족가능함을 보여라. 또 $T$의 모형에서는 $I$, $J$마다 위의 조건을 만족하는 원소가 무한히 많음을 보여라.
2. 모든 $X \subseteq \mathbb{N}$에서 $\Psi_X$가 $T$에서 실현가능하지만 고립되지 않음을 보여라.
3. $\mathbb{N}$의 부분집합의 열 $X_1, X_2, \dots$이 주어지면, 모든 $\Psi_{X_k}$를 생략하고 정의역이 가산인 $T$의 모형이 있음을 보여라. 모든 $X \subseteq \mathbb{N}$에서 $\Psi_X$를 생략하는 $T$의 모형도 있는가?
:::

:::solution
**(1)** 정의역이 $\mathbb{N}$의 유한 부분집합 전체이고 "$R_i$가 $S$에서 성립하는 것은 정확히 $i \in S$일 때"인 구조에서, $I$, $J$에 대한 문장은 $S = I$가 만족시킨다. 그래서 이 구조는 $T$의 모형이다.

$\mathfrak{M}$이 $T$의 모형이고 $r$이 자연수라 하자. $I \cup J$에 들지 않는 서로 다른 자연수 $n_1, \dots, n_r$을 잡는다. $1 \le s \le r$마다, $I \cup \{n_s\}$와 $J \cup \{n_t : t \ne s\}$에 대한 문장에 의해 $R_{n_s}$만 성립하고 다른 $R_{n_t}$는 성립하지 않으면서 $I$, $J$의 조건을 만족하는 원소가 있다. $s$가 다르면 이 원소들은 다르므로 조건을 만족하는 원소가 $r$개 이상 있다. $r$은 아무것이나 되므로 무한히 많다.

**(2)** $\Psi_X$의 유한 부분집합은 어떤 $I \subseteq X$와 $J \subseteq \mathbb{N} - X$에 대한 조건이므로 $T$의 모형이 실현한다. [[type-of-a-tuple|타입]]의 (1)에 의해 $\Psi_X$는 $T$에서 실현가능하다.

$1$-논리식 $A$가 $\Psi_X$를 고립시킨다고 하자. $T$의 모형 $\mathfrak{M}$과 $\mathfrak{M} \models A[a]$인 원소 $a$가 있다. $A$에 나오는 관계 기호는 유한 개이므로 $R_n$이 $A$에 나오지 않는 $n$을 잡고, $a$에서 $R_n$이 성립하는지만 반대로 바꾼 구조를 $\mathfrak{M}'$이라 하자. (1)에 의해 $I$, $J$의 조건을 만족하는 $a$ 아닌 원소가 $\mathfrak{M}$에 있고, 그 원소는 $\mathfrak{M}'$에서도 조건을 만족한다. 그래서 $\mathfrak{M}'$도 $T$의 모형이다. $A$에 나오는 기호의 해석은 두 구조에서 같으므로 $\mathfrak{M}' \models A[a]$이다. 고립시킨다는 가정에 의해 $a$는 두 구조에서 모두 $\Psi_X$를 실현한다. 그런데 $R_n x_1$과 $\neg R_n x_1$ 가운데 하나가 $\Psi_X$의 원소이고, 두 구조 가운데 하나에서만 $a$가 그것을 만족시킨다. 모순이다.

**(3)** (2)에 의해 $\Psi_{X_k}$는 모두 $T$에서 고립되지 않으므로 [[omitting-types-theorem|타입 생략 정리]]의 (2)를 $n_k = 1$, $\Phi_k = \Psi_{X_k}$에 쓰면 된다.

모두 생략하는 모형은 없다. $\mathfrak{M}$이 $T$의 모형이고 $a$가 그 원소이면, $X = \{i : a \text{에서 } R_i \text{가 성립한다}\}$로 둘 때 $a$가 $\Psi_X$를 실현한다. $\mathbb{N}$의 부분집합 전체는 열 하나로 늘어놓을 수 없어서 타입 생략 정리의 (2)와 어긋나지 않는다.
:::

:::exercise[모든 원소를 논리식으로 지목할 수 있는 구조]
$L$이 언어이고, $\mathfrak{M}$이 정의역이 $D$인 $L$-구조로서 모든 $a \in D$에서 $\{a\}$가 매개변수 없이 정의가능하다고 하자. $\mathfrak{M}'$은 $\mathfrak{M} \equiv \mathfrak{M}'$인 구조이다. $\mathfrak{M}'$의 정의역이 가산이거나 정렬할 수 있다고 가정하지 않는다.

1. $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 초등 매장이 정확히 하나 있음을 보여라.
2. $\mathfrak{M}$이 원자 모형이고 $\mathfrak{M}$의 자기동형사상이 항등함수뿐임을 보여라.
3. $R_0$을 실수인 대수적 수 전체의 체라 하자. 모든 실폐체 $R$에 대하여 $L_A$-구조로서 $R_0$에서 $R$로의 초등 매장이 정확히 하나 있음을 보여라.
:::

:::solution
**(1)** $1$-논리식 $C$가 $\{a\}$를 정의하면 "$C$를 만족시키는 원소가 정확히 하나 있다"는 문장이 $\mathfrak{M}$에서, 따라서 $\mathfrak{M}'$에서 참이다. $\mathfrak{M}'$에서 $C$를 만족시키는 하나뿐인 원소를 $h(a)$로 둔다. $C'$도 $\{a\}$를 정의하면 $\forall x_1 (C \leftrightarrow C')$이 $\mathfrak{M}$에서, 따라서 $\mathfrak{M}'$에서 참이므로 $h(a)$는 $C$를 무엇으로 잡아도 같다. 그래서 $a$마다 $C$를 골라 두지 않아도 함수 $h$가 정해진다.

$A$가 $n$-논리식이고 $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $D$의 원소의 열이며 $\mathfrak{M} \models A[\vec{a}]$라 하자. $C_i$가 $\{a_i\}$를 정의하는 $1$-논리식이고 $C_i(x_i)$가 그 변수를 $x_i$로 바꾼 $n$-논리식이면
$$
\forall x_1 \cdots \forall x_n \Bigl(\textstyle\bigwedge_{i=1}^{n} C_i(x_i) \to A\Bigr)
$$
가 $\mathfrak{M}$에서 참이다. 왼쪽을 만족시키는 열이 $\vec{a}$뿐이기 때문이다. 이 문장은 $\mathfrak{M}'$에서도 참이고 $h \circ \vec{a}$는 왼쪽을 만족시키므로 $\mathfrak{M}' \models A[h \circ \vec{a}]$이다. $\mathfrak{M} \not\models A[\vec{a}]$이면 $\neg A$에 같은 논법을 쓴다. 따라서 $h$는 초등 매장이다.

$g$도 초등 매장이면, $C$가 $\{a\}$를 정의할 때 $g(a)$는 $\mathfrak{M}'$에서 $C$를 만족시키므로 $g(a) = h(a)$이다.

**(2)** $\mathfrak{M} \models B[\vec{a}]$인 모든 $n$-논리식 $B$에서 (1)의 문장이 $A$ 대신 $B$로 성립하므로, $\bigwedge_{i=1}^{n} C_i(x_i)$가 [[atomic-model|원자 모형]]의 (1)의 (i)의 조건을 만족하는 논리식이다. 자기동형사상과 항등함수는 모두 $\mathfrak{M}$에서 $\mathfrak{M}$으로의 초등 매장이므로([[elementary-substructure|초등 부분구조와 초등 매장]]의 (2)의 (ii)) (1)을 $\mathfrak{M}' = \mathfrak{M}$에 쓰면 둘이 같다.

**(3)** $R_0$은 실폐체이므로([[real-closed-field|실폐체]]의 (7)의 (iii)) [[quantifier-elimination-for-real-closed-fields|타르스키의 양화사 제거]]의 (4)에 의해 모든 실폐체 $R$에서 $R_0 \equiv R$이다. $r \in R_0$이면 [[decidability-and-definable-sets-over-the-reals|실수의 1차 이론]]의 (5)의 (ii)에 의해 $\{r\}$은 $\mathbb{R}$에서 어떤 $1$-논리식 $C$로 정의된다. 같은 곳의 (i)에 의해 $R_0$은 $\mathbb{R}$의 초등 부분구조이므로 $R_0$에서 $C$를 만족시키는 원소도 $r$뿐이다. 그래서 $R_0$에서 모든 $\{r\}$이 매개변수 없이 정의가능하고, (1)을 쓸 수 있다.
:::
