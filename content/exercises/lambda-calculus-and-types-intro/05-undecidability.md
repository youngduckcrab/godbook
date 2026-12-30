---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[자기 부호만 알아보는 항]
1. 닫힌 순수한 항 $X$로서, 모든 수 $n$에 대하여 $n = \#X$이면 $X\,\overline{n} =_\beta \mathsf{T}$이고 $n \ne \#X$이면 $X\,\overline{n} =_\beta \mathsf{F}$인 것이 있음을 보여라.
2. $X$가 닫힌 순수한 항이라 하자. 모든 닫힌 순수한 항 $M$에 대하여 $M = X$이면 $PM =_\beta \mathsf{T}$이고 $M \ne X$이면 $PM =_\beta \mathsf{F}$인 닫힌 순수한 항 $P$는 없음을 보여라.
:::

:::solution
**1.** $m = n$이면 $1$, 아니면 $0$을 값으로 하는 $2$자리 함수는 같음의 특성함수이고, [[primitive-recursive-relation|원시 재귀 관계]]의 (1)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 함수이다. [[partial-recursive-functions-are-lambda-definable|부분 재귀 함수의 λ-정의]]의 (2)에 의해 이것을 λ-정의하는 닫힌 순수한 항 $D$가 있다. 서로 다른 변수 $x$, $y$로
$$
G = \lambda xy.\mathsf{Z}(Dxy)\mathsf{F}\mathsf{T}
$$
라 두면 $G$는 닫힌 순수한 항이고 $G\,\overline{m}\,\overline{n} =_\beta \mathsf{Z}(D\,\overline{m}\,\overline{n})\mathsf{F}\mathsf{T}$이다. [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 (4)에 의해 $\mathsf{Z}\,\overline{1}\,\mathsf{F}\mathsf{T} =_\beta \mathsf{T}$이고 $\mathsf{Z}\,\overline{0}\,\mathsf{F}\mathsf{T} =_\beta \mathsf{F}$이므로, $G\,\overline{m}\,\overline{n}$은 $m = n$이면 $\mathsf{T}$, 아니면 $\mathsf{F}$와 베타 동치이다.

[[scott-curry-theorem|스콧–커리 정리]]의 (1)에 의해 $X \twoheadrightarrow_\beta G\,\overline{\#X}$인 닫힌 순수한 항 $X$가 있다. 그러면 $X\,\overline{n} =_\beta G\,\overline{\#X}\,\overline{n}$이고, 이것은 $n = \#X$이면 $\mathsf{T}$, 아니면 $\mathsf{F}$와 베타 동치이다.

**2.** 그런 $P$가 있다고 하자. 닫힌 순수한 항은 하나보다 많으므로($\mathsf{I}$와 $\mathsf{K}$) $PM$은 $\mathsf{T}$와 베타 동치일 때도, $\mathsf{F}$와 베타 동치일 때도 있다. $\mathsf{T}$와 $\mathsf{F}$는 베타 동치가 아니므로 이것은 스콧–커리 정리의 (5)에 어긋난다. 1의 $X$는 항이 아니라 수를 받는다. 항에서 그 부호를 얻는 일은 항이 할 수 없지만, 부호를 받아 견주는 일은 할 수 있다.
:::

:::exercise[결정가능한 부호의 집합 고르기]
다음 성질을 갖는 닫힌 순수한 항 $M$ 전체를 $\mathcal{A}$라 할 때, $\#\mathcal{A}$가 결정가능 집합인 것을 모두 골라라.

1. $MM =_\beta M$이다.
2. $M$은 추상화이다.
3. $MN =_\beta \mathsf{I}$인 닫힌 순수한 항 $N$이 있다.
4. $M\mathsf{I} =_\beta \mathsf{T}$이고 $M\mathsf{I} =_\beta \mathsf{F}$이다.
5. $M$은 베타 정규형이고 $M =_\beta \mathsf{I}$이다.
:::

:::solution
답은 2, 4, 5이다. 닫힌 순수한 항 전체를 $\Lambda'$이라 하고, [[scott-curry-theorem|스콧–커리 정리]]의 (4)를 "정리"라 부르자. $\mathcal{A}$가 $\Lambda'$ 안에서 베타 동치에 닫혀 있으면 $\mathcal{A}$가 $\emptyset$인지 $\Lambda'$인지만 보면 된다.

**1.** 결정가능하지 않다. $M =_\beta N$이면 $MM =_\beta NN$이므로 $\mathcal{A}$는 베타 동치에 닫혀 있다. $\mathsf{I}\mathsf{I} =_\beta \mathsf{I}$이므로 $\mathsf{I} \in \mathcal{A}$이다. $\mathsf{K}\mathsf{K} =_\beta \lambda y.\mathsf{K}$이고, $\lambda y.\mathsf{K}$와 $\mathsf{K}$는 서로 다른 베타 정규형이므로 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $\mathsf{K} \notin \mathcal{A}$이다. 정리에 의해 결정가능하지 않다.

**2.** 결정가능하다. $\#(\lambda M) = \operatorname{pair}(2, \#M)$이고 변수, 적용, 상수의 부호의 왼쪽 성분은 $0$, $1$, $3$이다. 따라서 $\#\mathcal{A}$는 $\operatorname{left}(a) = 2$인 $a \in \#\Lambda'$ 전체이다. $\operatorname{left}$는 원시 재귀 함수이고 $\#\Lambda'$은 원시 재귀 집합이므로([[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4), [[codes-of-lambda-terms|람다 항의 부호]]의 (2)) [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)–(3)에 의해 결정가능하다. 추상화인지는 생김새의 성질이고 베타 동치에 닫혀 있지 않다. $\mathsf{I}\mathsf{I}$는 적용이다.

**3.** 결정가능하지 않다. $M =_\beta M'$이면 $MN =_\beta M'N$이므로 베타 동치에 닫혀 있다. $\mathsf{I}\mathsf{I} =_\beta \mathsf{I}$이므로 $\mathsf{I} \in \mathcal{A}$이다. $\boldsymbol{\Omega} \notin \mathcal{A}$를 보이자. [[beta-reduction|베타 축약]]의 (1)과 [[beta-normal-form|베타 정규형]]의 (5)에 의해 $\boldsymbol{\Omega}N$에서 한 걸음에 가는 항은 $N$이 움직인 $\boldsymbol{\Omega}N'$이거나 $\boldsymbol{\Omega}N$ 자신이다. $\boldsymbol{\Omega}$가 추상화가 아니기 때문이다. 그러므로 $\boldsymbol{\Omega}N$에서 가는 항은 모두 적용이다. $\boldsymbol{\Omega}N =_\beta \mathsf{I}$라면 $\mathsf{I}$가 베타 정규형이므로 처치–로서 정리에 의해 $\boldsymbol{\Omega}N \twoheadrightarrow_\beta \mathsf{I}$일 텐데, $\mathsf{I}$는 추상화이다. 정리에 의해 결정가능하지 않다.

**4.** 결정가능하다. 그런 $M$이 있으면 $\mathsf{T} =_\beta \mathsf{F}$일 텐데 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 (1)에 의해 그렇지 않다. $\mathcal{A} = \emptyset$이다.

**5.** 결정가능하다. $M$과 $\mathsf{I}$가 모두 베타 정규형이므로 처치–로서 정리의 (2)에 의해 $M = \mathsf{I}$이다. $\#\mathcal{A}$는 원소가 $\#\mathsf{I}$ 하나인 집합이다. "$M =_\beta \mathsf{I}$이다"만 남기면 [[undecidability-of-beta-equality|베타 동치의 결정 불가능성]]의 (1)에 의해 결정가능하지 않다.
:::

:::exercise[서로의 부호를 읽는 두 항]
1. $G$, $H$가 닫힌 순수한 항이면
   $$
   X \twoheadrightarrow_\beta G\,\overline{\#Y}, \quad Y \twoheadrightarrow_\beta H\,\overline{\#X}
   $$
   인 닫힌 순수한 항 $X$, $Y$가 있음을 보여라.
2. $X =_\beta \overline{\#Y}$이고 $Y =_\beta \overline{\#X}$이며 $X$와 $Y$가 베타 동치가 아닌 닫힌 순수한 항 $X$, $Y$가 있음을 보여라.
:::

:::solution
[[codes-of-lambda-terms|람다 항의 부호]]의 진술을 "부호의 (5)"처럼 인용한다.

**1.** $Y = H\,\overline{\#X}$로 잡을 생각으로, $n$에서 값이 $\#(H\,\overline{n})$인 $1$자리 함수 $f$를 보자. 부호의 (5)에 의해 $f(n) = \operatorname{ap}(\#H, \operatorname{ch}(n))$이므로 $f$는 원시 재귀 함수이고, [[partial-recursive-functions-are-lambda-definable|부분 재귀 함수의 λ-정의]]의 (2)에 의해 $f$를 λ-정의하는 닫힌 순수한 항 $F$가 있다. $G' = \lambda x.G(Fx)$로 두면 $G'$은 닫힌 순수한 항이다. [[scott-curry-theorem|스콧–커리 정리]]의 (1)에 의해 $X \twoheadrightarrow_\beta G'\,\overline{\#X}$인 닫힌 순수한 항 $X$를 잡고 $Y = H\,\overline{\#X}$로 둔다.

$Y$는 닫힌 순수한 항이고, 걸음 없이 둘째 조건을 만족한다. 또 $\#Y = f(\#X)$이므로 [[lambda-definable-function|λ-정의 가능한 함수]]의 (1)에 의해 $F\,\overline{\#X} \twoheadrightarrow_\beta \overline{\#Y}$이고
$$
\begin{aligned}
X &\twoheadrightarrow_\beta G'\,\overline{\#X} \\
&\to_\beta G(F\,\overline{\#X}) \twoheadrightarrow_\beta G\,\overline{\#Y}
\end{aligned}
$$
이다.

**2.** 1의 증명을 $G = H = \mathsf{I}$로 따라가 얻은 $X$와 $Y = \mathsf{I}\,\overline{\#X}$를 쓴다. $\mathsf{I}M \to_\beta M$이므로 $X =_\beta \overline{\#Y}$이고 $Y =_\beta \overline{\#X}$이다. 부호의 (4)와 (1)에 의해
$$
\begin{aligned}
\#X &\le \operatorname{ch}(\#X) = \#\overline{\#X} \\
&< \#(\mathsf{I}\,\overline{\#X}) = \#Y
\end{aligned}
$$
이므로 $\#X \ne \#Y$이다. $X =_\beta Y$라면 $\overline{\#Y} =_\beta \overline{\#X}$이고 [[church-numerals|처치 숫자]]의 (2)에 의해 $\#Y = \#X$가 되어 모순이다.
:::

:::exercise[베타 동치인 항들의 대표를 계산하기]
$\Lambda'$이 닫힌 순수한 항 전체의 집합이라 하자.

1. 다음을 모두 만족하는 $1$자리 재귀 함수 $f$는 없음을 보여라. $M \in \Lambda'$이면 $f(\#M) = \#M'$이고 $M' =_\beta M$인 항 $M'$이 있다. $M, N \in \Lambda'$이고 $M =_\beta N$이면 $f(\#M) = f(\#N)$이다.
2. 1의 두 조건 가운데 하나만 만족하는 재귀 함수는 각각 있는가?
3. 베타 정규형을 갖는 항의 부호 전체에서 정의되고 거기서 1의 두 조건을 만족하는 부분 재귀 함수 $g$가 있음을 보여라. 그런 $g$ 가운데 값이 언제나 베타 정규형의 부호인 것을 잡으면, $g$가 정의되는 모든 수에서 $g$와 값이 같은 $1$자리 재귀 함수는 없음을 보여라.
:::

:::solution
**1.** 그런 $f$가 있다고 하자. 둘째 조건과 [[undecidability-of-beta-equality|베타 동치의 결정 불가능성]]의 (4)에 의해 $f$는 $\#\Lambda'$에서 한 값만 갖는다. 특히 $f(\#\mathsf{T}) = f(\#\mathsf{F})$이고, 부호는 항을 정하므로 이 값을 부호로 갖는 항 $M'$은 하나이다. 첫째 조건에 의해 $\mathsf{T} =_\beta M' =_\beta \mathsf{F}$가 되어 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 (1)에 어긋난다.

**2.** 둘 다 있다. 첫째 조건만이면 $f(a) = a$로 둔다. $M' = M$이다. 둘째 조건만이면 상수함수로 둔다.

**3.** [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 (4)의 마지막 문장이 주는, $\#M$을 $M$의 베타 정규형의 부호로 보내는 부분 재귀 함수를 $g$라 하자. 정규형은 처음 항과 베타 동치이므로 첫째 조건이 성립한다. [[beta-normal-form|베타 정규형]]의 (4)와 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 베타 동치인 두 항은 같은 정규형을 가지므로 둘째 조건도 성립한다.

값이 언제나 베타 정규형의 부호이면 첫째 조건에 의해 $g(\#M)$은 $M$의 베타 정규형의 부호일 수밖에 없다. $g$가 정의되는 모든 수에서 $g$와 값이 같은 재귀 함수 $h$가 있다고 하자. $h(a) = \#\mathsf{I}$인 $a$ 전체의 집합 $C$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 결정가능하다. $\Lambda'$에서 $\mathsf{I}$와 베타 동치인 항 전체를 $\mathcal{A}$, $\mathsf{K}$와 베타 동치인 항 전체를 $\mathcal{B}$라 하자. 이 항들은 정규형을 가지므로 $h$의 값은 $\#\mathcal{A}$에서 $\#\mathsf{I}$, $\#\mathcal{B}$에서 $\#\mathsf{K}$이다. 그러면 $\#\mathcal{A} \subseteq C$이고 $C \cap \#\mathcal{B} = \emptyset$이다. $\mathcal{A}$와 $\mathcal{B}$는 공집합이 아니고 베타 동치에 닫혀 있으므로 [[scott-curry-theorem|스콧–커리 정리]]의 (3)에 어긋난다.
:::

:::exercise[베타 동치를 품는 동치관계]
$\Lambda'$이 닫힌 순수한 항 전체의 집합이고 $E$가 $\Lambda'$ 위의 동치관계라 하자. $M \mathrel{E} N$인 $M, N \in \Lambda'$의 $\operatorname{pair}(\#M, \#N)$ 전체의 집합을 $D_E$라 하자.

1. $M, N \in \Lambda'$이고 $M =_\beta N$이면 언제나 $M \mathrel{E} N$이라 하자. $D_E$가 결정가능 집합이면 $\Lambda'$의 모든 $M$, $N$에서 $M \mathrel{E} N$임을 보여라.
2. 다음 두 동치관계에서 $D_E$가 결정가능 집합이 아님을 보여라.
   - (가) $M =_{\beta\eta} N$이다.
   - (나) $M =_\beta N$이거나, $M$과 $N$이 모두 베타 정규형을 갖지 않는다.
3. 1에서 $E$가 베타 동치를 품는다는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $A \in \Lambda'$을 하나 고정하고 $M \mathrel{E} A$인 $M \in \Lambda'$ 전체를 $\mathcal{A}$라 하자. $\#\mathcal{A}$는 $\operatorname{pair}(a, \#A) \in D_E$인 $a$ 전체이다. $\operatorname{pair}$가 전단사이고 부호가 항을 정하기 때문이다. $a$에서 값이 $\operatorname{pair}(a, \#A)$인 함수는 원시 재귀 함수이므로([[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)) [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $\#\mathcal{A}$는 결정가능 집합이다.

$M \in \mathcal{A}$이고 $N \in \Lambda'$, $M =_\beta N$이면 가정에 의해 $N \mathrel{E} M$이고 $M \mathrel{E} A$이므로 $N \in \mathcal{A}$이다. 곧 $\mathcal{A}$는 $\Lambda'$ 안에서 베타 동치에 닫혀 있다. $A \in \mathcal{A}$이므로 [[scott-curry-theorem|스콧–커리 정리]]의 (4)에 의해 $\mathcal{A} = \Lambda'$이다. 모든 항이 $A$와 $E$로 이어지므로 모든 $M$, $N$에서 $M \mathrel{E} N$이다.

**2.** 두 관계 모두 베타 동치를 품는다. 1에 의해 $E$로 이어지지 않는 두 항을 찾으면 된다.

(가) $\mathsf{T} = \lambda\lambda v_1$과 $\mathsf{F} = \lambda\lambda v_0$에는 적용이 없으므로 베타 레덱스도 에타 레덱스도 없다. 둘은 서로 다른 베타–에타 정규형이므로 [[church-rosser-theorem-for-beta-eta|베타–에타 축약의 처치–로서 정리]]의 (4)에 의해 $\mathsf{T} =_{\beta\eta} \mathsf{F}$가 아니다.

(나) 먼저 동치관계이다. [[beta-normal-form|베타 정규형]]의 (4)에 의해 베타 동치인 두 항은 함께 정규형을 갖거나 함께 갖지 않으므로, 정규형을 갖지 않는 항은 모두 한 덩어리이고 정규형을 갖는 항은 베타 동치끼리 묶인다. $\mathsf{I}$는 정규형을 갖고 $\boldsymbol{\Omega}$는 갖지 않으므로 둘은 이어지지 않는다.

**3.** $E$를 같음, 곧 $M = N$이라 하자. $D_E$는 $\operatorname{left}(d) = \operatorname{right}(d)$이고 $\operatorname{left}(d) \in \#\Lambda'$인 $d$ 전체이다. $\#\Lambda'$이 원시 재귀 집합이고([[codes-of-lambda-terms|람다 항의 부호]]의 (2)) $\operatorname{left}$, $\operatorname{right}$가 원시 재귀 함수이므로 재귀 관계와 결정가능 집합의 (1)–(3)에 의해 $D_E$는 결정가능 집합이다. 그러나 $\mathsf{I} \ne \mathsf{K}$이다. 이 $E$는 베타 동치를 품지 않는다. $\mathsf{I}\mathsf{I} =_\beta \mathsf{I}$이지만 두 항은 다르다.
:::
