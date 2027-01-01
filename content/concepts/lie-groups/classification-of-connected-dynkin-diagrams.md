---
title: 연결된 딘킨 도형의 분류
title_en: Classification of Connected Dynkin Diagrams
aliases: [딘킨 도형의 분류, 기약 근계의 형, 근계의 형, 딘킨 도형의 표, ADE 분류, 카르탕–킬링 분류의 도형, classification of Dynkin diagrams, type of an irreducible root system, simply laced, types A B C D E F G]
kind: theorem
field: lie-groups
msc: ["17B22"]
level: undergrad
summary: "기약 근계의 딘킨 도형은 네 개의 무한한 계열 A, B, C, D 와 다섯 개의 예외 E₆, E₇, E₈, F₄, G₂ 가운데 정확히 하나와 동형이다. 표의 도형은 둘씩 동형이 아니다. 근의 길이가 한 가지인 것은 변의 겹수가 모두 1 일 때이고, 겹수가 2 이상인 변이 있으면 그 겹수가 긴 근과 짧은 근의 길이의 제곱의 비이다."
requires: [admissible-unit-vectors, cartan-matrix-of-a-root-system, cartan-matrix-determines-the-root-system, two-roots-in-a-root-system, weyl-group-of-a-root-system, weyl-group-acts-simply-transitively, irreducible-root-system, graph, subgraph, graph-isomorphism, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, leaves-of-a-tree, unique-paths-in-a-tree]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "23.2절 Classification of Dynkin diagrams, Theorem 23.7 p.115; 23.8절 Proof of Theorem 23.7 p.119–121, Remark 23.18 p.121; 23.9절 Simply laced and non-simply laced diagrams p.121–122; 21.5절 Dual root system p.109; 23.1절 Example 23.5 p.115"
    checked: original
    note: "Theorem 23.7 의 (i)이 이 항목의 (1)이다. 증명의 길은 다르다. 출처는 금지된 도형을 부분도형으로 갖지 않는다는 것으로 모양을 좁힌다. Remark 23.18 은 계수가 작을 때 겹치는 이름을 적고, 이 항목은 그 겹침을 막도록 번호의 범위를 정한다. (3)의 (i), (ii)는 23.9절의 첫머리에 설명으로 나온다. (4)는 21.5절이 B_n 과 C_n 이 서로 쌍대이고 A, D, G₂ 가 자기 자신과 쌍대라고 증명 없이 적은 것을 넓힌 것이다. 예 '카르탕 행렬에서 형 읽기' 의 행렬은 Example 23.5 의 C_n 에서 n = 3 인 경우이다. 반례 '조건을 하나만 살짝 넘은 도형' 은 23.8절이 금지하는 아핀 E₆ 이고, 0 으로 가는 벡터를 찾는 일은 Exercise 23.17 이 묻는다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "3.1절 Table 4 p.120, Table 5 p.121, Theorem 3.1.12 p.123–124; 3.2절 Remark 3.2.8 p.131, Table 8 p.135"
    checked: original
    note: "E, F₄, G₂ 의 번호는 출처의 Table 4 와 같고 B, C, D 의 번호는 거꾸로이다. 출처의 표에는 계수가 2 인 C 와 계수가 3 인 D 도 들어 있다. (3)의 (i), (ii)는 Remark 3.2.8 에 해당한다. 반례 '조건을 하나만 살짝 넘은 도형' 의 점에 놓은 수 1, 2, 3 은 Table 5 의 아핀 E₆ 의 줄과 같다. 예 '계수가 4 인 기약 근계의 후보' 에 나오는 D₄ 의 세 잎의 대칭은 Table 8 에 있다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "2절 Root systems and root strings, Remark 2.1 p.2"
    checked: original
    note: "출처는 두 정수의 곱이 3 이면 계수가 2 라는 것을 다른 책을 가리키며 쓴다. (3)의 (iii)이 그것을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
근계의 동형은 [[root-system|근계]], 기약, 기약 성분, 긴 근과 짧은 근은 [[irreducible-root-system|기약 근계와 가장 높은 근]], 도형, 겹수, 화살표, 연결, 딘킨 도형은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 것이다.

**표의 도형.** 다음 도형의 꼭짓점 집합은 모두 $\{1, \dots, \ell\}$이고, 따로 적지 않은 변의 겹수는 $1$이다. 이름의 아래 숫자는 꼭짓점의 개수이다.

- $\mathrm{A}_\ell$($\ell \ge 1$): 변은 $\{i, i+1\}$($1 \le i \le \ell - 1$)이다.
- $\mathrm{B}_\ell$($\ell \ge 2$): 변은 $\{i, i+1\}$($1 \le i \le \ell - 1$)이고, $\{\ell - 1, \ell\}$의 겹수는 $2$이며 화살표는 $\ell - 1$에서 $\ell$로 간다.
- $\mathrm{C}_\ell$($\ell \ge 3$): 변은 $\{i, i+1\}$($1 \le i \le \ell - 1$)이고, $\{\ell - 1, \ell\}$의 겹수는 $2$이며 화살표는 $\ell$에서 $\ell - 1$로 간다.
- $\mathrm{D}_\ell$($\ell \ge 4$): 변은 $\{i, i+1\}$($1 \le i \le \ell - 2$)과 $\{\ell - 2, \ell\}$이다.
- $\mathrm{E}_\ell$($\ell = 6, 7, 8$): 변은 $\{1, 3\}$, $\{2, 4\}$와 $\{i, i+1\}$($3 \le i \le \ell - 1$)이다.
- $\mathrm{F}_4$: 변은 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$이고, $\{2, 3\}$의 겹수는 $2$이며 화살표는 $2$에서 $3$으로 간다.
- $\mathrm{G}_2$: 변은 $\{1, 2\}$이고, 겹수는 $3$이며 화살표는 $1$에서 $2$로 간다.

다음이 성립한다.

1. (분류) $\Phi$가 기약 근계이면, $\Phi$의 딘킨 도형은 표의 도형 가운데 정확히 하나와 동형이다. 그 도형이 $\mathrm{X}_\ell$이면 $\Phi$를 **$\mathrm{X}_\ell$형**이라 한다. $\ell$은 $\Phi$의 계수이다. 기약이 아닌 근계 $\Phi \ne \emptyset$은 기약 성분의 형을 $\times$로 이어 부른다. 순서는 따지지 않는다. 예를 들어 기약 성분이 $\mathrm{A}_1$형 둘이면 $\mathrm{A}_1 \times \mathrm{A}_1$형이다. 계수가 $2$일 때 이 이름은 [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (5)에서 정한 것과 같다.
2. (겹치지 않는다) 표의 서로 다른 두 도형은 동형이 아니다. 따라서 두 기약 근계가 동형인 것은 정확히 두 근계의 형이 같을 때이다.
3. (길이와 겹수) $\Phi$가 기약 근계라 하자.
   - (i) $\Phi$의 근의 길이가 모두 같은 것은 정확히 딘킨 도형의 모든 변의 겹수가 $1$일 때이다. 곧 $\mathrm{A}_\ell$형, $\mathrm{D}_\ell$형, $\mathrm{E}_\ell$형일 때이다. 변이 없는 $\mathrm{A}_1$형도 여기에 든다.
   - (ii) 겹수가 $m \ge 2$인 변이 있으면 그런 변은 하나뿐이고, 긴 근의 길이의 제곱은 짧은 근의 길이의 제곱의 $m$배이다. $m$은 $\mathrm{B}_\ell$형, $\mathrm{C}_\ell$형, $\mathrm{F}_4$형에서 $2$, $\mathrm{G}_2$형에서 $3$이다. 표의 번호대로 단순근을 놓으면 긴 단순근은 $\mathrm{B}_\ell$형에서 $\alpha_1, \dots, \alpha_{\ell - 1}$, $\mathrm{C}_\ell$형에서 $\alpha_\ell$, $\mathrm{F}_4$형에서 $\alpha_1, \alpha_2$, $\mathrm{G}_2$형에서 $\alpha_1$이다.
   - (iii) $\alpha, \beta \in \Phi$이고 $\beta \ne \alpha$, $\beta \ne -\alpha$이며 $n(\alpha, \beta)\,n(\beta, \alpha) = m \ge 2$이면, 딘킨 도형에 겹수가 $m$인 변이 있다. 특히 이 곱이 $3$이면 $\Phi$의 계수는 $2$이고 $\Phi$는 $\mathrm{G}_2$형이다.
4. (쌍대) $\Phi$가 기약이면 $\Phi^\vee$도 기약이다. $\ell \ge 3$일 때 $\Phi$가 $\mathrm{B}_\ell$형이면 $\Phi^\vee$는 $\mathrm{C}_\ell$형이고, $\mathrm{C}_\ell$형이면 $\mathrm{B}_\ell$형이다. 나머지 형에서는 $\Phi^\vee$의 형이 $\Phi$의 형과 같다.
:::

:::english
**The diagrams of the table.** Each has vertex set $\{1,\dots,\ell\}$; edges have multiplicity $1$ unless stated otherwise.

- $\mathrm A_\ell$ ($\ell\ge1$): edges $\{i,i+1\}$, $1\le i\le\ell-1$.
- $\mathrm B_\ell$ ($\ell\ge2$): edges $\{i,i+1\}$, $1\le i\le\ell-1$; $\{\ell-1,\ell\}$ has multiplicity $2$ and arrow from $\ell-1$ to $\ell$.
- $\mathrm C_\ell$ ($\ell\ge3$): the same with arrow from $\ell$ to $\ell-1$.
- $\mathrm D_\ell$ ($\ell\ge4$): edges $\{i,i+1\}$, $1\le i\le\ell-2$, and $\{\ell-2,\ell\}$.
- $\mathrm E_\ell$ ($\ell=6,7,8$): edges $\{1,3\}$, $\{2,4\}$ and $\{i,i+1\}$, $3\le i\le\ell-1$.
- $\mathrm F_4$: edges $\{1,2\},\{2,3\},\{3,4\}$; $\{2,3\}$ has multiplicity $2$ and arrow from $2$ to $3$.
- $\mathrm G_2$: edge $\{1,2\}$ of multiplicity $3$ with arrow from $1$ to $2$.

1. The Dynkin diagram of an irreducible root system $\Phi$ is isomorphic to exactly one diagram $\mathrm X_\ell$ of the table; $\Phi$ is then said to be of **type** $\mathrm X_\ell$, and $\ell$ is its rank. A reducible root system $\Phi\neq\emptyset$ is named by the types of its irreducible components joined by $\times$, regardless of order. In rank $2$ this agrees with the names introduced earlier.
2. Distinct diagrams of the table are not isomorphic. Hence two irreducible root systems are isomorphic if and only if they have the same type.
3. Let $\Phi$ be irreducible. (i) All roots have the same length iff all edges have multiplicity $1$, i.e. iff the type is $\mathrm A_\ell$, $\mathrm D_\ell$ or $\mathrm E_\ell$. (ii) If there is an edge of multiplicity $m\ge2$, it is the only one, and the squared length of a long root is $m$ times that of a short root; $m=2$ for $\mathrm B_\ell,\mathrm C_\ell,\mathrm F_4$ and $m=3$ for $\mathrm G_2$. In the numbering of the table the long simple roots are $\alpha_1,\dots,\alpha_{\ell-1}$ for $\mathrm B_\ell$, $\alpha_\ell$ for $\mathrm C_\ell$, $\alpha_1,\alpha_2$ for $\mathrm F_4$, and $\alpha_1$ for $\mathrm G_2$. (iii) If $\alpha,\beta\in\Phi$, $\beta\neq\pm\alpha$ and $n(\alpha,\beta)n(\beta,\alpha)=m\ge2$, the Dynkin diagram has an edge of multiplicity $m$. In particular, if the product is $3$, then $\Phi$ has rank $2$ and type $\mathrm G_2$.
4. If $\Phi$ is irreducible, so is $\Phi^\vee$. For $\ell\ge3$, passing to the dual interchanges the types $\mathrm B_\ell$ and $\mathrm C_\ell$; every other type is preserved.
:::

## 직관

표를 그림으로 그리면 다음과 같습니다. 점은 꼭짓점이고 위의 숫자는 번호입니다. 점 사이의 $-$는 겹수가 $1$인 변, $\Rightarrow$와 $\Leftarrow$는 겹수가 $2$이고 그 방향의 화살표가 있는 변, $\Rrightarrow$는 겹수가 $3$인 변입니다. 여기서 $\Rightarrow$는 "이면"이라는 뜻이 아닙니다.

$$
\begin{aligned}
\mathrm{A}_\ell &: \ \overset{1}{\bullet} - \overset{2}{\bullet} - \cdots - \overset{\ell}{\bullet} \\
\mathrm{B}_\ell &: \ \overset{1}{\bullet} - \cdots - \overset{\ell-1}{\bullet} \Rightarrow \overset{\ell}{\bullet} \\
\mathrm{C}_\ell &: \ \overset{1}{\bullet} - \cdots - \overset{\ell-1}{\bullet} \Leftarrow \overset{\ell}{\bullet} \\
\mathrm{F}_4 &: \ \overset{1}{\bullet} - \overset{2}{\bullet} \Rightarrow \overset{3}{\bullet} - \overset{4}{\bullet} \\
\mathrm{G}_2 &: \ \overset{1}{\bullet} \Rrightarrow \overset{2}{\bullet}
\end{aligned}
$$

$\mathrm{D}_\ell$와 $\mathrm{E}_\ell$에는 갈림점이 하나 있습니다. 갈림점에서 뻗은 세 가지의 꼭짓점의 개수는 $\mathrm{D}_\ell$에서 $\ell - 3$, $1$, $1$이고, $\mathrm{E}_\ell$에서 $\ell - 4$, $2$, $1$입니다.

$$
\begin{aligned}
\mathrm{D}_\ell &: \ \overset{1}{\bullet} - \cdots - \overset{\ell-2}{\bullet} \!\! \begin{array}{l} {}^{\diagup} \ \overset{\ell-1}{\bullet} \\ {}_{\diagdown} \ \underset{\ell}{\bullet} \end{array} \\
\mathrm{E}_\ell &: \ \overset{1}{\bullet} - \overset{3}{\bullet} - \underset{\underset{\textstyle\underset{2}{\bullet}}{|}}{\overset{4}{\bullet}} - \overset{5}{\bullet} - \cdots - \overset{\ell}{\bullet}
\end{aligned}
$$

왜 이것뿐일까요? 단순근을 단위벡터로 바꾸면 도형에는 사이클이 없고, 겹친 변이나 갈림점 같은 눈에 띄는 곳이 많아야 한 군데입니다. 눈에 띄는 곳이 없으면 한 줄로 늘어선 $\mathrm{A}_\ell$입니다. 겹친 변이 하나 있으면 그것이 줄의 끝에 있거나, 네 점의 한가운데에 있습니다. 갈림점이 하나 있으면 세 가지의 길이가 부등식 하나에 걸립니다. 가지 둘이 짧으면 나머지 하나는 얼마든지 길어도 되고($\mathrm{D}_\ell$), 그렇지 않으면 세 경우밖에 없습니다($\mathrm{E}_\ell$).

번호의 범위에는 까닭이 있습니다. $\mathrm{C}_2$를 허락하면 $\mathrm{B}_2$와 같은 도형이 되고, $\mathrm{D}_3$은 $\mathrm{A}_3$과 같습니다. 같은 것을 두 번 적지 않도록 시작하는 숫자를 정한 것입니다.

:::figure{name="classification-of-connected-dynkin-diagrams" alt="꼭짓점이 4개인 도형 다섯 가지 A₄, B₄, C₄, D₄, F₄. B₄, C₄, F₄에는 화살표가 있는 두 줄짜리 변이 하나씩 있고 D₄는 꼭짓점 2에서 갈라진다."}
$\ell$을 바꾸면 꼭짓점이 $\ell$개인 표의 도형이 모두 나옵니다. 줄의 수가 변의 겹수이고, 화살표는 긴 단순근에서 짧은 단순근으로 갑니다. 속이 빈 점이 짧은 단순근입니다. 속이 빈 점이 없는 도형에서는 근의 길이가 모두 같습니다.
:::

## 증명

:::idea
단순근을 단위벡터로 바꾸어 허용된 단위벡터의 열에 관한 결과를 씁니다. 도형은 나무이고, 특징이 되는 곳은 많아야 하나입니다. 특징이 없는 나무는 한 줄, 갈림점이 하나인 나무는 세 줄을 한 점에 모은 것임을 가장 긴 경로로 보입니다. 나머지는 두 부등식의 해를 표와 맞추는 일입니다.
:::

:::hint
차수가 모두 $2$ 이하인 연결된 숲에서 가장 긴 경로를 잡으세요. 이 경로가 지나는 꼭짓점의 이웃이 모두 경로 위에 있으면, 연결 그래프이므로 경로가 전체입니다.
:::

:::hint
갈림점 $z$의 이웃 하나 $a$를 정하고, $z$에서 시작해 $a$를 거쳐 가는 경로 가운데 가장 긴 것을 잡으세요. 그 끝의 이웃은 몇 개일까요? 세 이웃에서 얻은 세 경로가 $z$ 말고 다른 꼭짓점에서 만날 수 있을까요?
:::

:::hint
(3)의 (iii)에서, 두 근의 정수의 곱이 $2$ 이상이면 두 근의 길이의 제곱의 비가 그 곱과 같습니다. 기약 근계의 길이는 많아야 두 가지입니다.
:::

:::proof
**(1)의 준비.** $\Phi$가 기약이고 $\alpha_1, \dots, \alpha_\ell$이 번호 붙인 밑이며 $G$가 딘킨 도형의 그래프라 하자. 기약이면 $\Phi \ne \emptyset$이므로 $\ell \ge 1$이다. [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (6)에 의해 $G$는 연결 그래프이고, [[admissible-unit-vectors|허용된 단위벡터의 열]]의 (9)에 의해 $G$는 허용열의 그래프이며 겹수도 같다. 아래에서 허용열의 (1)–(8)은 그 항목의 번호이다. 허용열의 (2)와 (3)에 의해 $G$는 나무이고 모든 꼭짓점의 차수는 $3$ 이하이며, 허용열의 (6)에 의해 겹수가 $2$ 이상인 변과 차수가 $3$인 꼭짓점은 합해서 많아야 하나이다.

먼저 다음을 보인다. **(한 줄)** $G$에 차수가 $3$인 꼭짓점이 없으면, 꼭짓점을 $v_1, \dots, v_\ell$로 늘어놓아 $\{v_i, v_{i+1}\}$($1 \le i \le \ell - 1$)이 변 전부가 되게 할 수 있다. $G$의 가장 긴 경로 $v_1, \dots, v_k$를 잡는다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)에 의해 경로의 길이는 $\ell - 1$ 이하이므로 있다). $k = 1$이면 변이 없고 $G$가 연결 그래프이므로 $\ell = 1$이다. $k \ge 2$이면 [[leaves-of-a-tree|나무의 잎]]의 (1)에 의해 $v_1$의 이웃은 $v_2$뿐이고 $v_k$의 이웃은 $v_{k-1}$뿐이다. $1 < i < k$이면 $v_i$의 차수는 $2$ 이하이므로 이웃은 $v_{i-1}$과 $v_{i+1}$뿐이다. 따라서 $\{v_1, \dots, v_k\}$는 이웃으로 닫혀 있고, [[components-of-a-graph|그래프의 연결 성분]]의 (4)의 (i)에 의해 이것이 꼭짓점 전체이다. 변은 모두 잇따른 두 항을 잇는다.

**(1)의 증명.** 네 경우로 나눈다.

*겹수가 $3$인 변이 있을 때.* 허용열의 (4)에 의해 $\ell = 2$이다. 화살표가 나가는 꼭짓점을 $1$, 들어오는 꼭짓점을 $2$로 보내면 $\mathrm{G}_2$로의 동형사상이다.

*겹수가 $2$인 변이 있을 때.* 그런 변은 하나뿐이고 차수가 $3$인 꼭짓점은 없다. (한 줄)로 늘어놓고, 겹수가 $2$인 변을 $\{v_p, v_{p+1}\}$, $q = \ell - p$라 하자. 단위벡터를 이 순서로 다시 늘어놓으면 허용열의 (7)에 의해 $p = 1$이거나 $q = 1$이거나 $p = q = 2$이다. $p = q = 2$이면 $\ell = 4$이다. 순서를 뒤집어도 이 모양은 그대로이므로 화살표가 $v_2$에서 $v_3$으로 간다고 해도 되고, $v_i$를 $i$로 보내면 $\mathrm{F}_4$로의 동형사상이다. $p = 1$이거나 $q = 1$이면, 필요하면 순서를 뒤집어 $q = 1$이라 하자. 겹수가 $2$인 변은 $\{v_{\ell-1}, v_\ell\}$이다. 화살표가 $v_{\ell-1}$에서 $v_\ell$로 가면 $\mathrm{B}_\ell$이다. $v_\ell$에서 $v_{\ell-1}$로 가고 $\ell \ge 3$이면 $\mathrm{C}_\ell$이고, $\ell = 2$이면 순서를 뒤집어 $\mathrm{B}_2$가 된다.

*겹수가 모두 $1$이고 차수가 $3$인 꼭짓점이 없을 때.* (한 줄)에 의해 $\mathrm{A}_\ell$이다. $\ell = 1$인 경우도 여기에 든다.

*겹수가 모두 $1$이고 차수가 $3$인 꼭짓점 $z$가 있을 때.* $z$ 말고는 차수가 모두 $2$ 이하이다. $z$의 세 이웃 가운데 하나를 $a$라 하고, $z$에서 시작하고 둘째 꼭짓점이 $a$인 경로 가운데 가장 긴 것 $z = u_0, u_1 = a, \dots, u_k$를 잡는다. $u_k$에 $u_{k-1}$이 아닌 이웃 $x$가 있다고 하자. $x$가 경로 위에 있으면 [[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (ii)에 의해 사이클이 생기고, 경로 위에 없으면 더 긴 경로가 생긴다. 둘 다 불가능하므로 $u_k$의 이웃은 $u_{k-1}$뿐이다. $1 \le i < k$이면 $u_i$의 차수가 $2$ 이하이므로 이웃은 $u_{i-1}$과 $u_{i+1}$뿐이다.

세 이웃에서 이렇게 얻은 세 경로는 $z$에서만 만난다. $z$가 아닌 꼭짓점 $x$가 두 경로 위에 있으면, 두 경로에서 $z$부터 $x$까지의 부분은 둘째 꼭짓점이 다르므로 $z$에서 $x$로 가는 서로 다른 두 경로이다. 이것은 [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 어긋난다. 세 경로가 지나는 꼭짓점 전체는 이웃으로 닫혀 있으므로 그래프의 연결 성분의 (4)의 (i)에 의해 $G$의 꼭짓점 전체이고, 변은 세 경로가 지나는 변뿐이다.

세 경로의 길이를 $p - 1 \ge q - 1 \ge r - 1 \ge 1$이라 하자. $z$를 뺀 꼭짓점을 바깥 끝에서부터 늘어놓으면 $G$는 허용열의 (8)의 모양이고, $(p, q, r)$는 $(p, 2, 2)$, $(3, 3, 2)$, $(4, 3, 2)$, $(5, 3, 2)$ 가운데 하나이다. $\ell = 1 + (p-1) + (q-1) + (r-1)$이다. $(p, 2, 2)$이면 $\ell = p + 2 \ge 4$이다. $z$를 $\ell - 2$로, 길이가 $1$인 두 경로의 끝을 $\ell - 1$과 $\ell$로, 길이가 $p - 1 = \ell - 3$인 경로의 꼭짓점을 $z$에 가까운 것부터 $\ell - 3, \dots, 1$로 보내면 $\mathrm{D}_\ell$로의 동형사상이다. $(p, 3, 2)$이고 $p = 3, 4, 5$이면 $\ell = p + 3$은 $6$, $7$, $8$이다. $z$를 $4$로, 길이가 $1$인 경로의 끝을 $2$로, 길이가 $2$인 경로의 꼭짓점을 $z$에 가까운 것부터 $3$, $1$로, 길이가 $p - 1 = \ell - 4$인 경로의 꼭짓점을 가까운 것부터 $5, \dots, \ell$로 보내면 $\mathrm{E}_\ell$로의 동형사상이다.

이로써 표의 도형 가운데 하나와 동형이다. 둘과 동형일 수 없다는 것은 (2)에서 보인다. 계수가 $2$인 표의 도형은 $\mathrm{A}_2$, $\mathrm{B}_2$, $\mathrm{G}_2$이고 겹수는 차례로 $1$, $2$, $3$이다. $\ell = 2$인 밑 $\{\alpha, \beta\}$에서 [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (5)의 $m = n(\alpha, \beta)\,n(\beta, \alpha)$는 이 겹수이고, $m = 0$이면 도형은 변이 없는 두 점이다. 따라서 이름이 일치한다.

**(2)** 도형의 동형사상은 꼭짓점의 개수, 차수([[graph-isomorphism|그래프의 동형]]의 (4)), 겹수, 화살표를 보존한다. 표의 두 도형이 동형이라 하자. $\ell$이 같다.

겹수가 $3$인 변이 있는 것은 $\mathrm{G}_2$뿐이다. 겹수가 $2$인 변이 있는 것은 $\mathrm{B}_\ell$, $\mathrm{C}_\ell$, $\mathrm{F}_4$이다. $\mathrm{F}_4$에서 이 변의 두 끝은 모두 차수가 $2$이지만, $\mathrm{B}_\ell$과 $\mathrm{C}_\ell$에서는 $\ell$의 차수가 $1$이다. $\mathrm{B}_\ell$에서 화살표가 들어오는 꼭짓점 $\ell$의 차수는 $1$이고, $\mathrm{C}_\ell$에서 화살표가 들어오는 꼭짓점 $\ell - 1$의 차수는 $\ell \ge 3$이므로 $2$이다. 따라서 이 셋은 서로 동형이 아니다.

겹수가 모두 $1$인 것은 $\mathrm{A}_\ell$, $\mathrm{D}_\ell$, $\mathrm{E}_\ell$이다. $\mathrm{A}_\ell$에는 차수가 $3$인 꼭짓점이 없고, 나머지 둘에는 하나 있다. 그 꼭짓점의 이웃 가운데 차수가 $1$인 것은 $\mathrm{D}_\ell$에서 $\ell - 1$과 $\ell$을 포함해 둘 이상이고, $\mathrm{E}_\ell$에서는 이웃 $2$, $3$, $5$ 가운데 $2$ 하나이다($3$은 $1$과, $5$는 $6$과 이어져 있다). 따라서 이 셋도 서로 동형이 아니다.

두 기약 근계가 동형인 것은 [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (3)에 의해 딘킨 도형이 동형인 것과 같고, 이것은 방금 보인 것에 의해 형이 같은 것과 같다.

**(3)** 카르탕 행렬과 딘킨 도형의 (1)에 의해, 겹수가 $m$인 변으로 이어진 두 단순근의 길이의 제곱은 $m$배 차이가 난다. 겹수가 모두 $1$이면 $G$가 연결 그래프이므로 모든 단순근의 길이가 같다. [[weyl-group-of-a-root-system|근계의 바일 군]]의 (2)와 (1)의 (ii)에 의해 모든 근은 어떤 단순근과 길이가 같으므로 모든 근의 길이가 같다. 겹수가 $m \ge 2$인 변이 있으면 길이가 다른 두 단순근이 있다. 이것과 표에서 (i)이 나온다.

(ii) 겹수가 $m \ge 2$인 변이 하나뿐이라는 것은 허용열의 (6)이다. 기약 근계의 길이는 많아야 두 가지이므로([[irreducible-root-system|기약 근계와 가장 높은 근]]의 (4)), 이 변의 두 단순근의 길이가 그 두 가지이고 제곱의 비는 $m$이다. 화살표가 나가는 단순근이 긴 근이고, 겹수가 $1$인 변으로 이어진 단순근은 길이가 같으므로 표에서 긴 단순근을 읽을 수 있다.

(iii) 필요하면 이름을 바꾸어 $\langle \alpha, \alpha \rangle \ge \langle \beta, \beta \rangle$라 하자. 곱이 $0$이 아니므로 $\alpha \perp \beta$가 아니고, [[two-roots-in-a-root-system|근계의 두 근]]의 (2)에 의해 $|n(\beta, \alpha)| = 1$이며 $\langle \alpha, \alpha \rangle = |n(\alpha, \beta)|\langle \beta, \beta \rangle$이다. 두 정수는 부호가 같으므로 $|n(\alpha, \beta)| = m$이다. 따라서 $\Phi$에는 제곱의 비가 $m$인 두 길이가 있다. (i)에 의해 겹수가 $m' \ge 2$인 변이 있고, (ii)에 의해 제곱의 비는 $m'$이므로 $m' = m$이다. $m = 3$이면 허용열의 (4)에 의해 $\ell = 2$이고 딘킨 도형은 $\mathrm{G}_2$이다.

**(4)** 기약 근계와 가장 높은 근의 (6)에 의해 $\Phi^\vee$도 기약이고, 카르탕 행렬과 딘킨 도형의 (7)에 의해 그 딘킨 도형은 화살표를 뒤집은 것이다. $\mathrm{A}_\ell$, $\mathrm{D}_\ell$, $\mathrm{E}_\ell$에는 화살표가 없으므로 그대로이다. $\ell \ge 3$이면 $\mathrm{B}_\ell$과 $\mathrm{C}_\ell$은 화살표만 반대이다. $\mathrm{B}_2$, $\mathrm{F}_4$, $\mathrm{G}_2$에서는 화살표를 뒤집은 도형이, $i$를 $\ell + 1 - i$로 보내는 함수로 원래의 도형과 동형이다.
:::

## 예시와 반례

:::example[계수가 4 인 기약 근계의 후보]
$\ell = 4$인 표의 도형은 $\mathrm{A}_4$, $\mathrm{B}_4$, $\mathrm{C}_4$, $\mathrm{D}_4$, $\mathrm{F}_4$의 다섯입니다. $\mathrm{D}_4$는 갈림점 $2$에 잎 $1$, $3$, $4$가 붙은 별 모양이라, 세 잎을 마음대로 바꾸어도 자기 자신과 동형입니다. $\ell = 3$이면 $\mathrm{A}_3$, $\mathrm{B}_3$, $\mathrm{C}_3$의 셋이고, $\ell = 9$이면 $\mathrm{A}_9$, $\mathrm{B}_9$, $\mathrm{C}_9$, $\mathrm{D}_9$의 넷입니다.
:::

:::example[카르탕 행렬에서 형 읽기]
카르탕 행렬이
$$
\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -2 \\ 0 & -1 & 2 \end{pmatrix}
$$
인 근계를 봅시다. $c_{23}c_{32} = 2$이고 $c_{12}c_{21} = 1$이므로 도형은 한 줄이고 겹수가 $1$, $2$입니다. $c_{32} = -1$이므로 화살표는 $3$에서 $2$로 갑니다. 따라서 $\mathrm{C}_3$형이고, 긴 단순근은 $\alpha_3$뿐입니다. 전치행렬은 $\mathrm{B}_3$형입니다.
:::

:::counterexample[기약이 아니면 곱이 3 이어도]
(3)의 (iii)은 기약일 때의 말입니다. 계수가 $2$인 $\mathrm{G}_2$형 근계와 계수가 $1$인 근계를 직교하는 두 공간에 놓아 합치면 계수가 $3$인 $\mathrm{G}_2 \times \mathrm{A}_1$형 근계가 됩니다. 두 정수의 곱이 $3$인 두 근이 있지만 계수는 $2$가 아닙니다. (i)도 기약이 필요합니다. $\{\pm e_1, \pm 5e_2\}$의 도형에는 변이 없지만 근의 길이는 두 가지입니다.
:::

:::counterexample[조건을 하나만 살짝 넘은 도형]
갈림점 하나에서 꼭짓점이 $2$개씩인 가지 셋이 뻗은 도형은 $\mathrm{E}_6$과 닮았지만 표에 없습니다. $(p, q, r) = (3, 3, 3)$이어서 $\tfrac{1}{3} + \tfrac{1}{3} + \tfrac{1}{3} = 1$이고, 허용열의 부등식이 등호에서 막힙니다. 이 도형을 카르탕 행렬처럼 읽은 $7 \times 7$ 행렬은 가역이 아닙니다. 가지의 바깥 끝부터 $1$, $2$를, 갈림점에 $3$을 놓은 벡터를 곱하면 영벡터가 됩니다.
:::

## 확인 질문

:::check[Φ 가 기약이고 Φ 와 그 쌍대 근계의 형이 다르면 Φ 는 무엇일까요?]
(4)에 의해 $\ell \ge 3$인 $\mathrm{B}_\ell$형이거나 $\mathrm{C}_\ell$형입니다. $\mathrm{B}_2$, $\mathrm{F}_4$, $\mathrm{G}_2$에도 길이가 두 가지 있지만, 화살표를 뒤집은 도형이 번호만 바꾸면 원래 도형과 같습니다.
:::

:::check[이 정리만으로 E₈형 근계가 있다고 말할 수 있을까요?]
없습니다. (1)은 기약 근계가 있으면 그 도형이 표 안에 있다는 것입니다. 표의 도형마다 그것을 딘킨 도형으로 갖는 근계가 있는지는 벡터를 실제로 적어 보여야 합니다. 허용열의 부등식을 통과했다는 것은 막는 까닭을 찾지 못했다는 뜻일 뿐입니다.
:::
