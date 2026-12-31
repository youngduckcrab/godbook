---
title: 그리피스의 첫째 부등식
title_en: Griffiths' First Inequality
aliases: [그리피스 부등식, 강자성 상관 부등식, 고온 전개의 일반형, Griffiths inequality, GKS I, first Griffiths inequality]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "60E15"]
level: undergrad
summary: 스핀 몇 개의 곱마다 상호작용을 주고 그 세기가 모두 0 이상이면, 스핀의 곱의 기댓값은 언제나 0 이상이다. 가중치를 쌍곡탄젠트의 곱으로 전개하면 남는 항의 계수가 모두 0 이상이라는 것이 이유이다.
requires: [finite-gibbs-distribution, ising-model-on-a-finite-graph, graph, set-operations, power-set, number-of-functions, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, laws-of-exponential-function]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.2절 High-temperature expansion, 식 (4.1), Proposition 4.2와 증명 (pp.39–40), 식 (4.3)과 그 아래의 문장 (p.40); 1.2.2 소절, 식 (1.7)과 그 아래의 문장 (p.10)"
    checked: original
    note: "출처는 외부장이 없고 모든 변의 상호작용이 β 로 같은 그래프의 이징 모형에서 전개 (4.2)를 증명하고, (4.3)에서 스핀의 곱의 기댓값이 0 이상임을 얻어 그리피스의 첫째 부등식이라 부른다. 1.2.2 소절은 같은 부등식을 무작위 덩어리 모형의 사건의 확률로 적은 (1.7)에서도 얻는다. (2)와 (3)은 4.2절의 계산을 변 대신 아무 꼭짓점 집합의 모임, 서로 다른 상호작용으로 넓힌 것이다. 출처는 배열 전체의 합이 0 이 되는 것을 스핀 하나를 뒤집어 보이고, 이 항목도 그렇게 한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$V$는 유한집합이다. $V = \emptyset$이어도 된다. $\{-1, 1\}^V$는 [[number-of-functions|함수의 집합]]이고, $\sigma \in \{-1, 1\}^V$와 $A \subseteq V$에 대하여 $\sigma_A = \prod_{x \in A} \sigma_x$, $\sigma_{\emptyset} = 1$은 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 표기이다. 유한집합 위의 합과 곱은 [[sum-over-a-finite-set|유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 것이고, $\cosh$, $\tanh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]이다.

**집합마다 준 상호작용.** $\mathcal{C} \subseteq \mathscr{P}(V)$이고 $C \in \mathcal{C}$마다 실수 $K_C$가 정해져 있다고 하자. $\sigma \in \{-1, 1\}^V$와 $f : \{-1, 1\}^V \to \mathbb{R}$에 대하여
$$
\begin{aligned}
w_K(\sigma) &= \exp\Bigl(\sum_{C \in \mathcal{C}} K_C\,\sigma_C\Bigr), \\
Z_K &= \sum_{\sigma \in \{-1, 1\}^V} w_K(\sigma), \\
\langle f \rangle_K &= \frac{1}{Z_K} \sum_{\sigma \in \{-1, 1\}^V} f(\sigma)\,w_K(\sigma)
\end{aligned}
$$
로 쓴다. $\langle f \rangle_K$는 에너지가 $-\sum_{C} K_C\sigma_C$이고 $\beta = 1$인 [[finite-gibbs-distribution|유한 깁스 분포]]에서의 기댓값이다.

**홀수 번 덮인 점.** $\mathcal{D} \subseteq \mathcal{C}$에 대하여, $x \in D$인 $D \in \mathcal{D}$의 개수가 홀수인 $x \in V$ 전체의 집합을 $o(\mathcal{D})$로 쓴다. $o(\emptyset) = \emptyset$이다. $A$, $B \subseteq V$에 대하여 $A \mathbin{\triangle} B = (A - B) \cup (B - A)$로 쓴다.

다음이 성립한다. $A$, $B$는 $V$의 부분집합이다.

1. (스핀의 곱) 모든 $\sigma$에서 $\sigma_A \sigma_B = \sigma_{A \triangle B}$이고, $\mathcal{D} \subseteq \mathcal{C}$이면 $\prod_{D \in \mathcal{D}} \sigma_D = \sigma_{o(\mathcal{D})}$이다. 또 $\sum_{\sigma} \sigma_A$는 $A = \emptyset$이면 $2^{|V|}$이고 $A \ne \emptyset$이면 $0$이다.
2. (전개) $K_C$의 부호와 상관없이
   $$
   \begin{aligned}
   &\sum_{\sigma \in \{-1, 1\}^V} \sigma_A\,w_K(\sigma) \\
   &\quad = 2^{|V|} \Bigl(\prod_{C \in \mathcal{C}} \cosh K_C\Bigr) \\
   &\qquad \cdot \sum_{\substack{\mathcal{D} \subseteq \mathcal{C} \\ o(\mathcal{D}) = A}}\ \prod_{D \in \mathcal{D}} \tanh K_D
   \end{aligned}
   $$
   이다.
3. (그리피스의 첫째 부등식) 모든 $C \in \mathcal{C}$에서 $0 \le K_C$이면
   $$
   \begin{aligned}
   &0 \le \langle \sigma_A \rangle_K, \\
   &2^{|V|} \le 2^{|V|}\prod_{C \in \mathcal{C}} \cosh K_C \le Z_K
   \end{aligned}
   $$
   이다.
4. (이징 모형) $G = (V, E)$가 [[graph|그래프]]이고 $J_e$($e \in E$)와 $h_x$($x \in V$)가 실수라 하자. $\mathcal{C} = E \cup \{\{x\} : x \in V\}$, $K_e = J_e$, $K_{\{x\}} = h_x$로 두면 $\langle f \rangle_K = \langle f \rangle_{G;J,h}$이고 $Z_K = Z_{G;J,h}$이다. 따라서 모든 $J_e$와 $h_x$가 $0$ 이상이면 $0 \le \langle \sigma_A \rangle_{G;J,h}$이고
   $$
   \begin{aligned}
   &\Bigl(\prod_{x \in V} 2\cosh h_x\Bigr)\prod_{e \in E} \cosh J_e \\
   &\quad \le Z_{G;J,h}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $V$ be a finite set, possibly empty, let $\mathcal{C} \subseteq \mathscr{P}(V)$, and let $K_C$ be a real number for each $C \in \mathcal{C}$. Write $\sigma_A = \prod_{x \in A}\sigma_x$, $\sigma_\emptyset = 1$, and $w_K(\sigma) = \exp(\sum_{C \in \mathcal{C}} K_C\sigma_C)$, $Z_K = \sum_\sigma w_K(\sigma)$, $\langle f \rangle_K = Z_K^{-1}\sum_\sigma f(\sigma)w_K(\sigma)$; this is the expectation for the finite Gibbs distribution with energy $-\sum_C K_C\sigma_C$ at $\beta = 1$. For $\mathcal{D} \subseteq \mathcal{C}$ let $o(\mathcal{D})$ be the set of $x \in V$ lying in an odd number of members of $\mathcal{D}$; thus $o(\emptyset) = \emptyset$. Write $A \mathbin{\triangle} B = (A - B) \cup (B - A)$. The following hold for $A, B \subseteq V$.

1. (Products of spins) $\sigma_A\sigma_B = \sigma_{A \triangle B}$ for all $\sigma$, and $\prod_{D \in \mathcal{D}} \sigma_D = \sigma_{o(\mathcal{D})}$ for $\mathcal{D} \subseteq \mathcal{C}$. The sum $\sum_\sigma \sigma_A$ is $2^{|V|}$ if $A = \emptyset$ and $0$ if $A \ne \emptyset$.
2. (Expansion) Whatever the signs of the $K_C$,
   $$
   \begin{aligned}
   &\sum_{\sigma \in \{-1, 1\}^V} \sigma_A\,w_K(\sigma) \\
   &\quad = 2^{|V|} \Bigl(\prod_{C \in \mathcal{C}} \cosh K_C\Bigr) \\
   &\qquad \cdot \sum_{\substack{\mathcal{D} \subseteq \mathcal{C} \\ o(\mathcal{D}) = A}}\ \prod_{D \in \mathcal{D}} \tanh K_D .
   \end{aligned}
   $$
3. (**Griffiths' first inequality**) If $K_C \ge 0$ for all $C \in \mathcal{C}$, then $\langle \sigma_A \rangle_K \ge 0$ and $Z_K \ge 2^{|V|}\prod_{C \in \mathcal{C}} \cosh K_C \ge 2^{|V|}$.
4. (Ising model) Let $G = (V, E)$ be a graph and let $J_e$ ($e \in E$), $h_x$ ($x \in V$) be real. With $\mathcal{C} = E \cup \{\{x\} : x \in V\}$, $K_e = J_e$ and $K_{\{x\}} = h_x$ we have $\langle f \rangle_K = \langle f \rangle_{G;J,h}$ and $Z_K = Z_{G;J,h}$. Hence if all $J_e$ and $h_x$ are nonnegative, then $\langle \sigma_A \rangle_{G;J,h} \ge 0$ and $Z_{G;J,h} \ge \bigl(\prod_{x \in V} 2\cosh h_x\bigr)\prod_{e \in E}\cosh J_e$.
:::

## 직관

상호작용 $K_C$가 $0$ 이상이라는 것은 $\sigma_C = 1$인 배열에 가중치를 더 주거나 적어도 덜 주지는 않는다는 뜻입니다. 변 $\{x, y\}$의 상호작용이면 두 스핀이 같은 쪽을 보게 돕고, 점 하나의 상호작용이면 그 스핀이 $1$이 되게 돕습니다. 돕기만 하는 힘을 아무리 섞어도 스핀의 곱이 평균에서 $-1$ 쪽으로 기울지는 않는다는 것이 이 정리입니다.

여러 사람이 저마다 "이 묶음은 짝이 맞아야 한다"고 조르는 모습을 떠올릴 수 있습니다. 조르는 말이 모두 같은 방향이면 서로 방해하지 않습니다. 변마다 "둘이 달라야 한다"는 말이 섞이면 이야기가 달라집니다. 이때 $K_C$가 음수인 것이 그 말에 해당하고, 아래 반례처럼 결론이 깨질 수 있습니다.

증명은 부등식을 다루지 않고 등식을 먼저 얻습니다. (2)의 오른쪽에서 부호를 정하는 것은 $\tanh K_D$의 곱뿐이라, $K$가 모두 $0$ 이상이면 더할 것이 모두 $0$ 이상입니다.

## 증명

:::idea
$s = 1$이거나 $s = -1$이면 $\exp(Ks) = \cosh K\,(1 + s\tanh K)$이다. 이것을 모두 곱해 펼치면 스핀의 곱 $\sigma_B$에 계수를 붙인 합이 되고, 배열 전체에서 더하면 $B = \emptyset$인 항만 남는다.
:::

:::hint
$\sigma_x^2 = 1$이므로 $\exp(K_C\sigma_C)$는 $\sigma_C$의 일차식이다.
:::

:::hint
$A \ne \emptyset$이면 $A$의 점 하나를 골라 그 스핀만 뒤집어 보라. $\sigma_A$의 부호가 바뀐다.
:::

:::proof
**(1)** 스핀의 값은 $1$이거나 $-1$이므로 $\sigma_x^2 = 1$이다. $\sigma_A\sigma_B$에서 $A \cap B$의 점의 스핀은 두 번 곱해져 $1$이 되고 $A \triangle B$의 점의 스핀은 한 번 곱해진다. 그래서 $\sigma_A\sigma_B = \sigma_{A \triangle B}$이다. $\prod_{D \in \mathcal{D}} \sigma_D$에서 $\sigma_x$는 $x \in D$인 $D \in \mathcal{D}$의 개수만큼 곱해지고, 그 거듭제곱은 개수가 홀수이면 $\sigma_x$, 짝수이면 $1$이다. 따라서 곱은 $\sigma_{o(\mathcal{D})}$이다.

$A = \emptyset$이면 $\sum_\sigma 1 = |\{-1, 1\}^V| = 2^{|V|}$이다(함수의 개수의 (3)). $A \ne \emptyset$이면 $a \in A$를 하나 잡고, $\sigma$의 $a$에서의 값만 부호를 바꾼 배열을 $\sigma'$이라 하자. $\sigma$를 $\sigma'$으로 보내는 함수는 두 번 하면 제자리로 돌아오므로 $\{-1, 1\}^V$에서 자신으로의 전단사이고, $\sigma'_A = -\sigma_A$이다. 유한집합 위의 합의 (3)에 의해 $\sum_\sigma \sigma_A = \sum_\sigma \sigma'_A = -\sum_\sigma \sigma_A$이므로 이 합은 $0$이다.

**(2)** 실수 $K$와 $s \in \{-1, 1\}$에서
$$
\begin{aligned}
\exp(Ks) &= \cosh K + s\sinh K \\
&= \cosh K\,(1 + s\tanh K)
\end{aligned}
$$
이다. 첫 등호는 쌍곡코사인과 쌍곡사인의 (2)이고, 둘째 등호는 $\tanh$의 정의이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $w_K(\sigma) = \prod_{C \in \mathcal{C}} \exp(K_C\sigma_C)$이므로, [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)와 이 항목의 (1)에 의해
$$
\begin{aligned}
&\frac{\sigma_A\,w_K(\sigma)}{\prod_{C} \cosh K_C} \\
&\quad = \sigma_A \prod_{C \in \mathcal{C}} (1 + \sigma_C\tanh K_C) \\
&\quad = \sum_{\mathcal{D} \subseteq \mathcal{C}} \Bigl(\prod_{D \in \mathcal{D}} \tanh K_D\Bigr)\,\sigma_{A \triangle o(\mathcal{D})}
\end{aligned}
$$
이다. $\sigma$에 대하여 더하고 두 합의 순서를 바꾸면(유한집합 위의 합의 (7)), (1)의 마지막 문장에 의해 $A \triangle o(\mathcal{D}) = \emptyset$, 곧 $o(\mathcal{D}) = A$인 항만 남고 그 항에는 $2^{|V|}$이 붙는다.

**(3)** $0 \le K_C$이면 $0 \le \tanh K_C$이다(쌍곡탄젠트는 순증가이고 $\tanh 0 = 0$이다. 쌍곡탄젠트와 역쌍곡함수의 (3)). 그래서 (2)의 오른쪽은 $0$ 이상이고, $0 < Z_K$로 나누면 $0 \le \langle \sigma_A \rangle_K$이다. $A = \emptyset$이면 (2)의 왼쪽은 $Z_K$이고, 오른쪽의 합에는 $\mathcal{D} = \emptyset$인 항 $1$이 들어 있으며 나머지 항은 $0$ 이상이다. 따라서 $2^{|V|}\prod_C \cosh K_C \le Z_K$이다. $1 \le \cosh K_C$이므로(쌍곡코사인과 쌍곡사인의 (3)의 (i)) 첫 부등식도 성립한다.

**(4)** $E$의 원소는 원소를 $2$개 갖고 $\{x\}$는 $1$개 가지므로 $E$와 $\{\{x\} : x \in V\}$는 서로소이고, $K$는 모순 없이 정해진다. $\sigma_{\{x, y\}} = \sigma_x\sigma_y$, $\sigma_{\{x\}} = \sigma_x$이므로 $w_K$는 이징 모형의 가중치이다. 나머지는 (3)이다. $2^{|V|}\prod_{x} \cosh h_x = \prod_x 2\cosh h_x$이다.
:::

## 예시와 반례

:::example[세 점의 순환 그래프]
$V = \{1, 2, 3\}$이고 세 변의 상호작용이 모두 $J$이며 외부장이 없다고 합시다. $t = \tanh J$로 쓰면, $o(\mathcal{D}) = \emptyset$인 변의 모임은 공집합과 변 셋 전부이고, $o(\mathcal{D}) = \{1, 2\}$인 것은 $\{\{1, 2\}\}$와 $\{\{1, 3\}, \{2, 3\}\}$입니다. (2)에 의해
$$
\langle \sigma_1\sigma_2 \rangle = \frac{t + t^2}{1 + t^3}
$$
입니다. $0 \le J$이면 $0$ 이상입니다. 분자의 $t$는 두 점을 바로 잇는 변의 몫이고, $t^2$은 점 $3$을 거치는 길의 몫입니다.
:::

:::example[세 스핀을 한꺼번에 묶는 상호작용]
$V = \{1, 2, 3\}$, $\mathcal{C} = \{V\}$이고 $K_V = K$라 합시다. $\mathcal{D}$는 $\emptyset$과 $\{V\}$뿐이므로 $\langle \sigma_1\sigma_2\sigma_3 \rangle_K = \tanh K$이고, $A$가 $\emptyset$도 $V$도 아니면 $\langle \sigma_A \rangle_K = 0$입니다. $K$가 양수여도 $\langle \sigma_1 \rangle_K$는 양수가 아닙니다. 정리는 $0$ 이상이라고만 말합니다.
:::

:::counterexample[상호작용이 음수인 변 하나]
두 점 $1$, $2$를 잇는 변의 상호작용이 $J = -1$이고 외부장이 없으면, (2)에 의해 $\langle \sigma_1\sigma_2 \rangle = \tanh(-1) < 0$입니다. $0 \le K_C$라는 가정이 빠지면 (3)의 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[네 점의 순환 그래프에서 마주 보는 두 스핀의 상관은 얼마인가?]
변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 1\}$이고 상호작용이 모두 $J$, 외부장이 $0$이라 합시다. $t = \tanh J$로 쓰면 $o(\mathcal{D}) = \{1, 3\}$인 $\mathcal{D}$는 $2$를 거치는 변 둘과 $4$를 거치는 변 둘이고, $o(\mathcal{D}) = \emptyset$인 것은 공집합과 전체입니다. 그래서 $\langle \sigma_1\sigma_3 \rangle = 2t^2/(1 + t^4)$입니다. $J$가 음수여도 $0$ 이상입니다. (3)의 가정은 충분조건일 뿐입니다.
:::

:::check[외부장이 없는 이징 모형에서 원소가 홀수 개인 집합의 상관이 0인 까닭을 (2)에서 읽을 수 있는가?]
$\mathcal{D}$가 변들의 모임이면, 변마다 점이 둘씩이므로 점 $x$가 드는 변의 개수를 모든 $x$에서 더한 값은 $2|\mathcal{D}|$로 짝수입니다. 그래서 홀수 번 덮인 점의 개수 $|o(\mathcal{D})|$는 짝수입니다. $|A|$가 홀수이면 $o(\mathcal{D}) = A$인 $\mathcal{D}$가 없고 (2)의 오른쪽은 빈 합 $0$입니다.
:::
