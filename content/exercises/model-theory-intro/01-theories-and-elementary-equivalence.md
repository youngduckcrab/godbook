---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Isomorphic Structures 절, 자기동형사상 뒤의 연습문제, content/model-theory/basics/isomorphism.tex:124–128"
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Logical consequences 절, 연습문제, elementarity.tex:174–176; Some relational structures 장, Dense linear orders 절, 연습문제 categorica->completa, relational.tex:194–203"
added: 2026-12-24
---

:::exercise[가지가 하나 달린 길의 꼭짓점]
꼭짓점이 $1, 2, 3, 4, 5, 6$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{3, 6\}$인 그래프를 $L_{\mathrm{gr}}$-구조로 본 것을 $\mathfrak{M}$이라 하자. $1$-논리식 $A$를
$$
\begin{aligned}
A = {}&\forall x_2 \forall x_3 \bigl((x_1 \mathrel{\tilde{R}} x_2 \\
&\land\ x_1 \mathrel{\tilde{R}} x_3) \to x_2 \doteq x_3\bigr)
\end{aligned}
$$
으로 두고, $\sigma : \{1\} \to \{1, 2\}$를 $\sigma(1) = 2$인 함수라 하자.

1. $\mathfrak{M} \models A[a]$인 꼭짓점 $a$를 모두 구하라.
2. $A_\sigma$를 적고, $B = \exists x_2 (x_1 \mathrel{\tilde{R}} x_2 \land A_\sigma)$일 때 $\mathfrak{M} \models B[a]$인 $a$를 모두 구하라.
3. $\mathfrak{M} \models C[a]$인 $a$가 $6$뿐인 $1$-논리식 $C$를 하나 적어라.
4. $\mathfrak{M} \models C[a]$인 $a$가 $1$뿐인 $1$-논리식 $C$는 없음을 보여라.
:::

:::solution
**(1)** $A$는 "이웃이 많아야 하나이다"라는 뜻이다. 이웃의 개수는 $1, 2, 3, 4, 5, 6$에서 차례로 $1, 2, 3, 2, 1, 1$이므로 답은 $1, 5, 6$이다.

**(2)** $A_\sigma$는 $2$-논리식이므로 묶는 변수가 $x_3$, $x_4$로 바뀌어
$$
\begin{aligned}
A_\sigma = {}&\forall x_3 \forall x_4 \bigl((x_2 \mathrel{\tilde{R}} x_3 \\
&\land\ x_2 \mathrel{\tilde{R}} x_4) \to x_3 \doteq x_4\bigr)
\end{aligned}
$$
이다. [[formula-with-parameters|원소를 넣은 논리식]]의 (6)의 (ii)에 의해 $\mathfrak{M} \models A_\sigma[a, b]$인 것은 정확히 $\mathfrak{M} \models A[b]$일 때이다. 그래서 $B$는 "$1$, $5$, $6$ 가운데 하나와 인접한다"는 뜻이고, 답은 $1$의 이웃 $2$, $5$의 이웃 $4$, $6$의 이웃 $3$이다. ($x_1$ 자리에 $x_2$를 글자만 바꾸어 넣으면 $x_2$가 $\forall x_2$에 묶여 이 뜻이 되지 않는다.)

**(3)** $1$, $5$, $6$ 가운데 $6$만 이웃이 셋인 꼭짓점과 인접한다. 그래서
$$
\begin{aligned}
C = \bigl(A \land {}&\exists x_2 \exists x_3 \exists x_4 (((x_1 \mathrel{\tilde{R}} x_2 \\
&\land\ x_2 \mathrel{\tilde{R}} x_3) \land x_2 \mathrel{\tilde{R}} x_4) \\
&\land ((\neg\, x_3 \doteq x_4 \\
&\land \neg\, x_1 \doteq x_3) \\
&\land \neg\, x_1 \doteq x_4))\bigr)
\end{aligned}
$$
로 둔다. 뒷부분은 "$x_1$의 어떤 이웃이 $x_1$ 말고도 서로 다른 두 이웃을 갖는다"이다. $1$의 이웃 $2$는 $1$ 말고 이웃이 $3$ 하나이고, $5$의 이웃 $4$도 $3$ 하나이며, $6$의 이웃 $3$은 $2$와 $4$를 갖는다.

**(4)** $1$과 $5$, $2$와 $4$를 맞바꾸고 $3$, $6$을 그대로 두는 함수 $h$는 변 $\{1, 2\}$와 $\{4, 5\}$, $\{2, 3\}$과 $\{3, 4\}$를 맞바꾸고 $\{3, 6\}$을 그대로 둔다. [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (3)에 의해 $h$는 $\mathfrak{M}$에서 $\mathfrak{M}$으로의 동형사상이다. 원소를 넣은 논리식의 (9)의 (ii)에 의해 모든 $1$-논리식 $C$에서 $\mathfrak{M} \models C[1]$인 것은 정확히 $\mathfrak{M} \models C[5]$일 때이다. 그래서 $1$에서만 성립하는 $C$는 없다.
:::

:::exercise[실수 안의 다섯 순서]
실수의 부분집합
$$
\begin{gathered}
D_1 = \{\tfrac1n : n \in \mathbb{N}\}, \\
D_2 = D_1 \cup \{0\}, \\
D_3 = D_1 \cup \{-\tfrac1n : n \in \mathbb{N}\}, \\
D_4 = D_3 \cup \{0\}, \\
D_5 = \{-n : n \in \mathbb{N}\}
\end{gathered}
$$
에 실수의 순서를 제한한 전순서집합을 $L_<$-구조로 본 것을 차례로 $\mathfrak{M}_1, \dots, \mathfrak{M}_5$라 하자. $1 \le i < j \le 5$인 $(i, j)$ 가운데 $\mathfrak{M}_i \equiv \mathfrak{M}_j$인 것을 모두 찾아라. 초등 동치가 아닌 두 구조는 문장으로 갈라라.
:::

:::solution
답은 $(1, 5)$ 하나이다.

**초등 동치인 쌍.** $\frac1n$에 $-n$을 대응시키는 함수 $D_1 \to D_5$는 전단사이고, $\frac1n < \frac1m$인 것은 정확히 $m < n$일 때, 곧 $-n < -m$일 때이므로 순서동형사상이다. [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (3)에 의해 $\mathfrak{M}_1 \cong \mathfrak{M}_5$이고, [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (3)에 의해 $\mathfrak{M}_1 \equiv \mathfrak{M}_5$이다.

**가르는 문장.** 순서와 그래프를 구조로 보기의 (4)의 (i)에 따라 "$x_1$은 최소 원소이다"와 "$x_2$는 $x_1$의 바로 다음 원소이다"를 각각
$$
\begin{gathered}
\mathrm{m} = \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1, \\
\begin{aligned}
\mathrm{n} = \bigl(&x_1 \mathrel{\dot{<}} x_2 \land \neg\, \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \\
&\land\ x_3 \mathrel{\dot{<}} x_2)\bigr)
\end{aligned}
\end{gathered}
$$
으로 적는다. 세 문장
$$
\begin{gathered}
F = \exists x_1 \mathrm{m}, \\
G = \exists x_1 (\mathrm{m} \land \exists x_2 \mathrm{n}), \\
H = \forall x_1 (\exists x_2\, x_1 \mathrel{\dot{<}} x_2 \to \exists x_2 \mathrm{n})
\end{gathered}
$$
을 본다. $F$는 최소 원소가 있다는 것, $G$는 최소 원소가 있고 그 바로 다음 원소가 있다는 것, $H$는 최대가 아닌 모든 원소에 바로 다음 원소가 있다는 것이다.

- $D_1$에는 최소 원소가 없다. $\frac1n$보다 작은 $\frac1{n+1}$이 있기 때문이다. $\mathfrak{M}_1$과 $\mathfrak{M}_5$에서 $F$는 거짓이다.
- $D_2$의 최소 원소는 $0$이고, $0 < \frac1n$이면 $\frac1{n+1}$이 그 사이에 있으므로 $0$의 바로 다음 원소가 없다. $F$는 참, $G$는 거짓이다.
- $D_3$의 최소 원소는 $-1$이고 바로 다음 원소는 $-\frac12$이다. $-\frac1n$의 바로 다음 원소는 $-\frac1{n+1}$이고, $n \ge 2$이면 $\frac1n$의 바로 다음 원소는 $\frac1{n-1}$이며, $1$은 최대 원소이다. $G$와 $H$가 참이다.
- $D_4$의 최소 원소도 $-1$이고 바로 다음 원소는 $-\frac12$이므로 $G$는 참이다. $0$은 최대 원소가 아니고 $D_2$에서와 같은 까닭으로 바로 다음 원소가 없으므로 $H$는 거짓이다.

따라서 $F$는 $\mathfrak{M}_1$, $\mathfrak{M}_5$를 나머지 셋과 가르고, $G$는 $\mathfrak{M}_2$를 $\mathfrak{M}_3$, $\mathfrak{M}_4$와 가르며, $H$는 $\mathfrak{M}_3$과 $\mathfrak{M}_4$를 가른다.
:::

:::exercise[두 이론의 모형을 합치기와 겹치기]
$L$이 언어이고 $T$, $T'$이 $L$-이론이라 하자. $L$-이론 $T \vee T'$을 $\{(A \lor B) : A \in T,\ B \in T'\}$으로 정한다.

1. $L$-구조 $\mathfrak{M}$이 $T \vee T'$의 모형인 것은 정확히 $\mathfrak{M}$이 $T$의 모형이거나 $T'$의 모형일 때임을 보여라. $T = \emptyset$인 경우도 확인하라.
2. $T$와 $T'$을 모두 유한 개의 문장으로 말할 수 있으면 $T \cup T'$과 $T \vee T'$도 그러함을 보여라.
3. $T \cup T'$은 유한 개의 문장으로 말할 수 있지만 $T$와 $T'$은 어느 것도 그렇지 않은 언어 $L$과 이론 $T$, $T'$을 하나 찾아라.
:::

:::solution
**(1)** $\mathfrak{M}$이 $T$의 모형이면 모든 $A \in T$가 참이므로 모든 $(A \lor B)$가 참이다. $T'$의 모형일 때도 같다. 거꾸로 $\mathfrak{M}$이 어느 쪽의 모형도 아니면 $\mathfrak{M} \not\models A$인 $A \in T$와 $\mathfrak{M} \not\models B$인 $B \in T'$이 있고, 이때 $(A \lor B)$가 거짓이므로 $\mathfrak{M}$은 $T \vee T'$의 모형이 아니다. $T = \emptyset$이면 $T \vee T' = \emptyset$이고, 모든 구조가 $T$의 모형이면서 $T \vee T'$의 모형이므로 이때도 맞는다.

**(2)** [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 (2)에 의해 $T$, $T'$과 각각 같은 모형을 갖는 $\{C\}$, $\{C'\}$이 있다. $T \cup T'$의 모형은 정확히 둘 모두의 모형이므로 $\{(C \land C')\}$과 같은 모형을 갖고, (1)에 의해 $T \vee T'$은 $\{(C \lor C')\}$과 같은 모형을 갖는다.

**(3)** 서로 다른 상수 기호 $c_1, c_2, \dots$로 된 언어 $L$에서
$$
\begin{gathered}
T = \{\neg\, c_i \doteq c_j : i, j \in \mathbb{N},\ i < j\}, \\
T' = \{c_i \doteq c_j : i, j \in \mathbb{N},\ i < j\}
\end{gathered}
$$
로 둔다. $c_1 \doteq c_2$와 $\neg\, c_1 \doteq c_2$가 $T \cup T'$에 들므로 $T \cup T'$은 모형이 없고 $\{\bot\}$과 같은 모형을 갖는다.

$T$나 $T'$의 유한 부분집합에 나오는 상수의 번호가 모두 $N$ 이하라 하자($N \in \mathbb{N}$). 정의역이 $\{1, \dots, N + 1\}$이고 $n \le N$이면 $c_n$을 $n$으로, $n > N$이면 $N + 1$로 해석한 구조는 $T$의 그 유한 부분집합의 모형이지만 $c_{N+1}$과 $c_{N+2}$의 값이 같으므로 $T$의 모형이 아니다. 정의역이 $\{1, 2\}$이고 $n \le N$이면 $c_n$을 $1$로, $n > N$이면 $2$로 해석한 구조는 $T'$의 그 유한 부분집합의 모형이지만 $c_1$과 $c_{N+1}$의 값이 다르므로 $T'$의 모형이 아니다. 유한 개의 문장으로 말할 수 있는 성질의 (2)의 끝 문장에 의해 $T$와 $T'$은 유한 개의 문장으로 말할 수 없다.
:::

:::exercise[표시된 원소가 정확히 둘인 무한 구조]
$R$이 $1$자리 관계 기호이고 $L = \{R\}$이라 하자. $L$-구조 $\mathfrak{M}$의 정의역의 원소 $a$가 $\langle a \rangle \in R^{\mathfrak{M}}$을 만족하면 $a$가 표시되었다고 하자. $T$를, 정의역이 무한집합이고 표시된 원소가 정확히 둘이라고 말하는 $L$-이론이라 하자.

1. 그런 $T$를 하나 적고, $T$가 모든 문장을 가름을 보여라.
2. $T$를 유한 개의 문장으로 말할 수 없음을 보여라.
3. "모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models T'$인 것은 정확히 $\mathfrak{M}$에 표시된 원소가 유한 개일 때"인 $L$-이론 $T'$은 없음을 보여라.
:::

:::solution
**(1)** 표시된 원소가 정확히 둘이라는 문장은
$$
\begin{aligned}
B = {}&\exists x_1 \exists x_2 \bigl((\neg\, x_1 \doteq x_2 \\
&\land (R x_1 \land R x_2)) \\
&\land \forall x_3 (R x_3 \to (x_3 \doteq x_1 \\
&\quad \lor\ x_3 \doteq x_2))\bigr)
\end{aligned}
$$
이다. [[sentences-about-size|크기를 말하는 문장]]의 (8)에 의해 $T = \Gamma_\infty \cup \{B\}$로 두면 된다. 정의역이 $\mathbb{N}$이고 표시된 원소가 $1$, $2$인 구조가 모형이므로 $T$는 만족가능하다.

정의역이 가산 무한인 두 모형을 $\mathfrak{M}$, $\mathfrak{M}'$이라 하자. 표시된 원소는 둘씩이고, 표시되지 않은 원소의 집합은 가산 무한집합에서 두 원소를 뺀 것이므로 둘 다 가산 무한이다. 표시된 원소끼리, 표시되지 않은 원소끼리 전단사로 짝지은 것은 동형사상이다. $T$의 모형의 정의역은 모두 무한집합이고 가산 무한인 모형은 모두 동형이므로 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (3)의 (ii)에 의해 $T$는 모든 문장을 가른다.

**(2)** $T$의 유한 부분집합 $T_0$이 주어지면, $A_{\ge n} \in T_0$인 모든 $n$보다 크고 $2$ 이상인 자연수 $N$을 잡는다. 정의역이 $\{1, \dots, N\}$이고 표시된 원소가 $1$, $2$인 구조는 $T_0$의 모형이지만 정의역이 유한집합이므로 $T$의 모형이 아니다. [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 (2)의 끝 문장에 의해 $T$를 유한 개의 문장으로 말할 수 없다.

**(3)** 그런 $T'$이 있다고 하자. 자연수 $k$에서 표시된 원소가 $k$개 이상이라는 문장을
$$
C_k = \exists x_1 \cdots \exists x_k \textstyle\bigl(\mathrm{Dis}_k \land \bigwedge_{i=1}^{k} R x_i\bigr)
$$
로 둔다($\mathrm{Dis}_k$는 크기를 말하는 문장의 것이다). $T' \cup \{C_k : k \in \mathbb{N}\}$의 유한 부분집합에 나오는 $k$가 모두 $N$ 이하이면($N \in \mathbb{N}$), 정의역이 $\mathbb{N}$이고 $1, \dots, N$만 표시된 구조가 그 모형이다. 표시된 원소가 유한 개이므로 $T'$의 모형이기 때문이다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 전체의 모형 $\mathfrak{M}$이 있다. $\mathfrak{M}$에서는 모든 $k$에 대해 표시된 원소가 $k$개 이상이므로 표시된 원소가 무한히 많은데, $\mathfrak{M} \models T'$이므로 유한 개여야 한다. 모순이다.
:::

:::exercise[모형이 겹치지 않는 이론 사이의 문장]
$L$이 언어라 하자.

1. $T$, $T'$이 $L$-이론이고 둘 모두의 모형인 $L$-구조가 없으면, $T \models C$이고 $T' \models \neg C$인 $L$-문장 $C$가 있음을 보여라.
2. $T_1$, $T_2$, $T_3$이 $L$-이론이고 이 가운데 어느 둘도 공통의 모형을 갖지 않는다고 하자. $T_i \models C_i$ ($i = 1, 2, 3$)이고, 모든 $L$-구조에서 $C_1$, $C_2$, $C_3$ 가운데 많아야 하나만 참인 $L$-문장 $C_1$, $C_2$, $C_3$이 있음을 보여라.
3. 정의역이 무한한 모든 $L$-구조에서 참이고 정의역이 유한한 모든 $L$-구조에서 거짓인 $L$-문장은 없음을 보여라. 정의역이 무한한 구조와 유한한 구조는 겹치지 않는데 (1)을 쓸 수 없는 까닭은 무엇인가?
:::

:::solution
**(1)** $T \cup T'$은 모형이 없으므로 [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 모형이 없는 유한 부분집합 $S$를 갖는다. $S \cap T$의 원소들의 유한 연언을 $C$라 하자. $C$의 연언 성분은 모두 $T$의 원소이므로 $T \models C$이다($S \cap T = \emptyset$이면 $C = \top$이다). $\mathfrak{M}$이 $T'$의 모형이면 $S \cap T'$의 원소가 모두 참인데 $S$의 모형은 없으므로 $S \cap T$의 어떤 원소가 거짓이고, [[formula-with-parameters|원소를 넣은 논리식]]의 (8)에 의해 $\mathfrak{M} \not\models C$이다. 곧 $T' \models \neg C$이다.

**(2)** (1)에 의해 $i < j$인 세 쌍마다 $T_i \models E_{i,j}$이고 $T_j \models \neg E_{i,j}$인 문장 $E_{1,2}$, $E_{1,3}$, $E_{2,3}$이 있다.
$$
\begin{gathered}
C_1 = (E_{1,2} \land E_{1,3}), \\
C_2 = (\neg E_{1,2} \land E_{2,3}), \\
C_3 = (\neg E_{1,3} \land \neg E_{2,3})
\end{gathered}
$$
으로 두면 $T_i \models C_i$이다. $C_1$과 $C_2$는 $E_{1,2}$의 참에서, $C_1$과 $C_3$은 $E_{1,3}$의 참에서, $C_2$와 $C_3$은 $E_{2,3}$의 참에서 어긋나므로 어느 둘도 한 구조에서 함께 참이 아니다.

**(3)** 그런 문장 $C$가 있으면 $\Gamma_\infty \models C$이다. 매개 상수와 원소가 있는 콤팩트성의 (2)에 의해 $\Gamma_\infty$의 유한 부분집합 $S$에서 $S \models C$이다. $A_{\ge n} \in S$인 $n$보다 모두 큰 자연수 $N$을 잡으면, 정의역이 원소를 $N$개 갖는 $L$-구조는 $S$의 모형이므로 $C$가 참이다. 정의역이 유한집합이므로 모순이다.

정의역이 무한한 구조는 정확히 $\Gamma_\infty$의 모형이지만, 정의역이 유한한 구조를 모형으로 하는 이론은 없다. (1)은 겹치지 않는 두 모임이 모두 이론의 모형 전체일 때의 말이다.
:::

:::exercise[이웃의 개수에 한계가 없는 그래프]
$T$가 $T_{\mathrm{gr}} \subseteq T$인 $L_{\mathrm{gr}}$-이론이라 하자. $T$의 모형의 정의역의 원소 $a$에 대하여, $a$와 인접하는 원소를 $a$의 이웃이라 한다.

1. 모든 자연수 $k$에 대하여 이웃이 $k$개 이상인 원소를 갖는 $T$의 모형이 있으면, 이웃이 무한히 많은 원소를 갖고 정의역이 가산인 $T$의 모형이 있음을 보여라.
2. $T$의 모든 모형에서 모든 원소의 이웃이 유한 개이면, $T$의 모든 모형에서 모든 원소의 이웃이 $k$개 이하인 자연수 $k$가 있음을 보여라.
3. "$T_{\mathrm{gr}}$의 모든 모형 $\mathfrak{M}$에서, $\mathfrak{M} \models T'$인 것은 정확히 $\mathfrak{M}$의 모든 원소의 이웃이 유한 개일 때"인 $L_{\mathrm{gr}}$-이론 $T'$은 없음을 보여라.
:::

:::solution
**(1)** 자연수 $k$마다 "$x_1$의 이웃이 $k$개 이상이다"를 말하는 $1$-논리식을 $\mathrm{N}_k$라 하자. 예컨대 $\exists x_2 \cdots \exists x_{k+1}$ 뒤에 논리식 $x_1 \mathrel{\tilde{R}} x_i$ ($2 \le i \le k + 1$)와 $\neg\, x_i \doteq x_j$ ($2 \le i < j \le k + 1$)들의 유한 연언을 붙이면 된다. $k \le l$이면 $\mathrm{N}_l$을 만족시키는 원소는 $\mathrm{N}_k$도 만족시킨다.

$\Phi = \{\mathrm{N}_k : k \in \mathbb{N}\}$이라 하자. $\Phi$의 유한 부분집합 $\Phi_0$에 나오는 $k$가 모두 $N$ 이하이면($N \in \mathbb{N}$), 가정에 의해 이웃이 $N$개 이상인 원소를 갖는 $T$의 모형이 있고 그 원소는 $\Phi_0$의 모든 원소를 만족시킨다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (4)를 $n = 1$로 쓰면, 정의역이 가산인 $T$의 모형과 모든 $\mathrm{N}_k$를 만족시키는 원소가 있다. 이 원소의 이웃은 무한히 많다.

**(2)** 그런 $k$가 없으면 자연수 $k$마다 이웃이 $k + 1$개 이상인 원소를 갖는 $T$의 모형이 있다. (1)에 의해 이웃이 무한히 많은 원소를 갖는 $T$의 모형이 있으므로 가정과 모순이다.

**(3)** 그런 $T'$이 있으면 $T = T_{\mathrm{gr}} \cup T'$의 모든 모형에서 모든 원소의 이웃이 유한 개이다. 자연수 $k$에 대하여 꼭짓점이 $1, \dots, k + 2$이고 $1$이 나머지 모두와 인접하며 다른 변이 없는 그래프를 $L_{\mathrm{gr}}$-구조로 본 것은 정의역이 유한집합이므로 $T$의 모형이다. $1$의 이웃은 $k + 1$개이다. 이것이 모든 $k$에서 성립하므로 (2)와 모순이다.
:::

:::exercise[이름이 없는 원소의 개수만 다른 모형]
서로 다른 상수 기호 $c_1, c_2, \dots$로 된 언어 $L = \{c_n : n \in \mathbb{N}\}$에서
$$
T = \{\neg\, c_i \doteq c_j : i, j \in \mathbb{N},\ i < j\}
$$
이라 하자. $T$의 모형 $\mathfrak{M}$의 정의역의 원소 가운데 어느 $c_n^{\mathfrak{M}}$과도 다른 것을 이름이 없는 원소라 하자.

1. 정의역이 가산인 $T$의 두 모형이 동형인 것은 정확히, 이름이 없는 원소의 개수가 같거나(유한 개일 때) 둘 다 무한히 많을 때임을 보여라.
2. $T$가 모든 문장을 가름을 보여라.
3. $1$-논리식인 $L$-논리식 $A$로서, $T$의 모든 모형 $\mathfrak{M}$에서 $\mathfrak{M} \models A[a]$인 것이 정확히 $a$가 이름이 없는 원소일 때인 것은 없음을 보여라.
:::

:::solution
$T$의 모형 $\mathfrak{M}$에서 $c_n^{\mathfrak{M}}$들은 서로 다르므로 정의역은 무한집합이다. 이름이 없는 원소의 집합을 $U(\mathfrak{M})$으로 쓴다.

**(1)** $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이면 $h(c_n^{\mathfrak{M}}) = c_n^{\mathfrak{M}'}$이므로 $h$는 $U(\mathfrak{M})$을 $U(\mathfrak{M}')$으로 일대일로 옮긴다. 그래서 두 집합은 원소의 개수가 같거나 둘 다 무한집합이다. 거꾸로 그러하면, 가산집합의 무한 부분집합은 가산 무한이므로 $U(\mathfrak{M})$에서 $U(\mathfrak{M}')$으로의 전단사가 있다. 이 전단사와 $c_n^{\mathfrak{M}}$에 $c_n^{\mathfrak{M}'}$을 대응시키는 함수를 합친 것은 정의역 사이의 전단사이고 상수의 해석을 지키므로 동형사상이다.

**(2)** 정의역이 가산 무한인 $T$의 두 모형 $\mathfrak{M}$, $\mathfrak{M}'$과 $L$-문장 $A$가 주어졌다고 하자. $A$에 나오는 상수 기호 전체의 유한집합을 $L_0$이라 하면 $A$는 $L_0$-문장이다. 두 정의역에서 $L_0$의 상수의 값을 뺀 나머지는 가산 무한집합에서 유한 개를 뺀 것이므로 둘 다 가산 무한이다. $L_0$의 상수의 값은 상수의 값끼리, 나머지는 나머지끼리 짝지으면 $\mathfrak{M}|_{L_0}$에서 $\mathfrak{M}'|_{L_0}$으로의 동형사상이 된다($L_0$의 서로 다른 상수의 값은 서로 다르다). [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (3)과 (7)에 의해 $\mathfrak{M} \models A$인 것은 정확히 $\mathfrak{M}' \models A$일 때이다. $A$는 아무 $L$-문장이므로 $\mathfrak{M} \equiv \mathfrak{M}'$이다. $T$는 만족가능하고 모형의 정의역이 모두 무한집합이므로 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (3)의 (ii)에 의해 모든 문장을 가른다.

(1)에 의해 정의역이 가산 무한인 모형에는 동형이 아닌 것들이 있다. 이름이 없는 원소가 하나도 없는 것과 하나인 것이 그 예이다. 그래도 모든 문장을 가른다.

**(3)** 그런 $A$가 있다고 하자. $\exists x_1 A$는 $T$의 모형 $\mathfrak{M}$에서 참인 것이 정확히 $U(\mathfrak{M}) \ne \emptyset$일 때인 문장이다. 정의역이 $\mathbb{N}$이고 $c_n$을 $n$으로 해석한 모형에서는 거짓이고, $c_n$을 $n + 1$로 해석한 모형에서는 $1$이 이름이 없는 원소이므로 참이다. 두 모형이 초등 동치라는 (2)와 모순이다.
:::
