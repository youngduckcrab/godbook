---
title: 유한 콕세터 군의 분류
title_en: Classification of Finite Coxeter Groups
aliases: [유한 반사군의 분류, 유한 콕세터 계의 분류, 콕세터의 분류 정리, classification of finite Coxeter groups, classification of finite reflection groups, finite irreducible Coxeter groups]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "양의 정부호 콕세터 그래프의 목록에 있는 그래프가 모두 실제로 양의 정부호임을 보여 분류를 마무리한다. 콕세터 군이 유한한 것은 그래프의 연결 성분이 모두 목록에 있는 것과 같고, 유한 반사군은 공간의 차원과 형마다의 성분의 개수로 정해진다."
requires: [positive-definite-coxeter-graph, classification-of-positive-definite-coxeter-graphs, coxeter-graph, components-of-a-graph, coxeter-system, geometric-form-of-a-coxeter-matrix, finite-coxeter-groups-are-positive-definite, coxeter-presentation-of-a-finite-reflection-group, finite-reflection-group, reflection-root-system, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, root-system, classical-root-systems, exceptional-root-systems, classification-of-connected-dynkin-diagrams, label-five-inequality, sylvester-criterion, orthogonal-map, orthonormal-basis-exists, orthogonal-complement]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "Theorem 2.4 p.12, Theorem 2.6 p.12, Table 3 p.13"
    checked: original
    note: "(2)는 Theorem 2.4 와 Theorem 2.6 을 합친 것이다. 출처는 그래프의 분류의 증명을 다른 책에 미룬다. 목록의 그래프가 양의 정부호라는 (1)의 증명은 이미 있는 근계의 단순근과 H₄ 의 네 행렬식으로 여기서 적었다. (3)과 (4)는 앞의 항목들을 모아 적은 것이다."
  - ref: singla-finite-coxeter-groups
    loc: "Theorem 1.25 p.7, Theorem 1.27 p.8"
    checked: original
    note: "(1)은 Theorem 1.25 의 (2)이고, (2)의 연결된 경우는 Theorem 1.27 이다. 출처는 둘 다 증명을 적지 않는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "1.1절 Coxeter-Catalan Combinatorics, p.1–2, Figure 1.1; 2.1절 Figure 2.1, p.14, 2.1절의 끝 문단, p.15–16"
    checked: original
    note: "출처는 유한 반사군의 분류를 역사와 함께 소개하고, 기약인 것의 목록을 정다포체의 대칭군과 바일 군이라는 서로 겹치는 두 부류로 그림에 보인다. 그래프의 목록은 Figure 2.1 이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.5 Coxeter simplexes, Theorem 29, p.21–23; 5.6 Regular polyhedra and tessellations, Corollary 40, p.28"
    checked: original
    note: "Theorem 29 의 구면의 경우가 (2)의 그래프의 목록이다. Corollary 40 은 {3, 6}과 {4, 4}를 평면의 정규 타일링으로 적는다. 예시 '한 줄짜리 그래프의 표를 바꾸어 보기'에서 행렬식이 0 이 되는 두 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 그래프 $\Gamma_M$, 그 부분, 기약은 [[coxeter-graph|콕세터 그래프]], 양의 정부호, 목록의 그래프, "형"은 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]], 연결 성분은 [[components-of-a-graph|그래프의 연결 성분]], 콕세터 계는 [[coxeter-system|콕세터 계]]의 것이다. 반사 근계와 계수는 [[reflection-root-system|반사 근계]], $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 단순계는 [[simple-system-of-a-reflection-root-system|단순계와 양근]], 단순계의 콕세터 행렬은 [[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]], 직교사상은 [[orthogonal-map|직교사상]]의 것이다. 그래프의 연결 성분 $C$ 위의 부분이 $\mathrm{X}$와 동형이면 $C$를 **$\mathrm{X}$형 성분**이라 한다.

다음이 성립한다. $n$은 $1$ 이상인 정수이다.

1. (**목록의 그래프는 모두 양의 정부호이다**) $\mathrm{A}_n$($n \ge 1$), $\mathrm{B}_n$($n \ge 2$), $\mathrm{D}_n$($n \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{H}_3$, $\mathrm{H}_4$, $\mathrm{I}_2(m)$($m \ge 5$)은 모두 양의 정부호이다.
2. (**분류**) $(W; s_1, \dots, s_n)$이 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계라 하자. $W$가 유한군인 것은 정확히 $\Gamma_M$의 모든 연결 성분 위의 부분이 (1)의 그래프와 동형일 때이다. 이때 연결 성분마다 그런 그래프는 하나뿐이다. 특히 $M$이 기약이면, $W$가 유한군인 것은 정확히 $M$이 (1)의 그래프 가운데 하나의 형일 때이다.
3. (모두 나타난다) $r \ge 1$이고 $\mathrm{X}^{(1)}, \dots, \mathrm{X}^{(r)}$이 (1)의 그래프의 열이며(같은 것이 거듭 나와도 된다) $n$이 이 그래프들의 꼭짓점의 개수의 합이라 하자. $E$가 $\dim E \ge n$인 유한차원 실내적공간이면, 다음을 만족하는 계수가 $n$인 반사 근계 $\Phi \subseteq E$가 있다: $\Phi$의 단순계의 콕세터 그래프의 서로 다른 연결 성분을 $C_1, \dots, C_r$로 늘어놓아 모든 $k$에서 $C_k$가 $\mathrm{X}^{(k)}$형이 되게 할 수 있다.
4. (**유한 반사군의 분류**) $E$, $E'$이 유한차원 실내적공간이고 $\Phi \subseteq E$, $\Phi' \subseteq E'$이 반사 근계이며 $\Delta$, $\Delta'$이 각각의 단순계라 하자. (1)의 그래프 $\mathrm{X}$에 대하여 $\Delta$의 콕세터 행렬의 콕세터 그래프의 $\mathrm{X}$형 성분의 개수를 $c_{\mathrm{X}}(\Phi)$라 하고, $\Phi = \emptyset$이면 $c_{\mathrm{X}}(\Phi) = 0$이라 한다. 이 수는 단순계와 그 번호를 고르는 방법에 따라 달라지지 않는다. 다음 두 조건은 서로 동치이다.
   - (가) 전단사인 직교사상 $T : E \to E'$이 있어 $\{T \circ w \circ T^{-1} : w \in W(\Phi)\} = W(\Phi')$이다.
   - (나) $\dim E = \dim E'$이고, (1)의 모든 그래프 $\mathrm{X}$에서 $c_{\mathrm{X}}(\Phi) = c_{\mathrm{X}}(\Phi')$이다.
:::

:::english
Coxeter graphs, their parts and irreducibility, positive definiteness, the graphs of the list and types, connected components, Coxeter systems, reflection root systems and their ranks, $W(\Phi)$, simple systems and their Coxeter matrices, and orthogonal maps are as in their entries. A connected component $C$ of a graph is a **component of type $\mathrm{X}$** if the part on $C$ is isomorphic to $\mathrm{X}$.

The following hold; $n$ is an integer $\ge 1$.

(1) (**The graphs of the list are all positive definite**) $\mathrm{A}_n$ ($n \ge 1$), $\mathrm{B}_n$ ($n \ge 2$), $\mathrm{D}_n$ ($n \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{H}_3$, $\mathrm{H}_4$ and $\mathrm{I}_2(m)$ ($m \ge 5$) are all positive definite.

(2) (**Classification**) Let $(W; s_1, \dots, s_n)$ be a Coxeter system of a Coxeter matrix $M$ of size $n$. Then $W$ is finite if and only if the part of $\Gamma_M$ on every connected component is isomorphic to a graph in (1); that graph is then unique for each component. In particular, if $M$ is irreducible, then $W$ is finite if and only if $M$ is of the type of one of the graphs in (1).

(3) (All of them occur) Let $r \ge 1$, let $\mathrm{X}^{(1)}, \dots, \mathrm{X}^{(r)}$ be a list of graphs in (1), repetitions allowed, and let $n$ be the sum of their numbers of vertices. If $E$ is a finite-dimensional real inner product space with $\dim E \ge n$, then there is a reflection root system $\Phi \subseteq E$ of rank $n$ such that the distinct connected components of the Coxeter graph of a simple system of $\Phi$ can be listed as $C_1, \dots, C_r$ with $C_k$ of type $\mathrm{X}^{(k)}$ for all $k$.

(4) (**Classification of finite reflection groups**) Let $\Phi \subseteq E$ and $\Phi' \subseteq E'$ be reflection root systems in finite-dimensional real inner product spaces, with simple systems $\Delta$ and $\Delta'$. For a graph $\mathrm{X}$ in (1) let $c_{\mathrm{X}}(\Phi)$ be the number of components of type $\mathrm{X}$ of the Coxeter graph of the Coxeter matrix of $\Delta$, and let $c_{\mathrm{X}}(\Phi) = 0$ if $\Phi = \emptyset$. This number does not depend on the choice of the simple system or its numbering. The following are equivalent: (a) there is a bijective orthogonal map $T : E \to E'$ with $\{T \circ w \circ T^{-1} : w \in W(\Phi)\} = W(\Phi')$; (b) $\dim E = \dim E'$ and $c_{\mathrm{X}}(\Phi) = c_{\mathrm{X}}(\Phi')$ for every graph $\mathrm{X}$ in (1).
:::

## 직관

거울 몇 장으로 만든 만화경에 유한 개의 상만 보이려면 거울을 어떤 각으로 세워야 할까요? 앞의 단원들은 이 물음을 그래프의 물음으로 바꾸었습니다. 군이 유한한 것은 쌍선형 형식이 내적인 것과 같고, 형식이 내적이려면 그래프의 연결 성분이 짧은 목록 안에 있어야 합니다.

아직 반대 방향이 남아 있었습니다. 목록은 "이것 말고는 안 된다"는 후보의 표였고, 후보가 모두 합격하는지는 따로 확인해야 합니다. 이 항목이 하는 일이 그 확인입니다. 대부분의 후보는 이미 본 근계의 단순근 사이의 각으로 나타나므로 새로 셈할 것이 없습니다. 남은 것은 표에 $5$ 이상의 수가 있는 $\mathrm{H}_3$, $\mathrm{H}_4$, $\mathrm{I}_2(m)$이고, 이들만 직접 셈합니다. $\mathrm{H}_4$의 셈은 황금비가 $\tfrac{5}{3}$보다 작다는 부등식 하나로 끝납니다. $\tfrac{1 + \sqrt{5}}{2} = 1.618\cdots$과 $\tfrac{5}{3} = 1.666\cdots$이니 아슬아슬하게 합격하는 셈입니다.

결과를 공간의 말로 옮기면 (4)입니다. 유한 반사군은 서로 수직인 부분공간에서 따로 움직이는 기약인 조각들과, 아무것도 움직이지 않는 나머지 방향으로 나뉩니다. 조각의 이름과 개수, 전체 차원을 말하면 유한 반사군을 회전과 뒤집기를 빼고 하나로 정한 것입니다.

## 증명

:::idea
(1)에서 $\mathrm{A}$, $\mathrm{B}$, $\mathrm{D}$, $\mathrm{E}$, $\mathrm{F}$형은 근계의 단순근을 길이 $1$로 고친 것의 내적이 바로 $B_M$의 값이라는 데서 나오고, $\mathrm{H}$형은 앞 주 소행렬의 행렬식으로 확인합니다. (2)는 유한성의 판정, 성분마다 살피기, 그래프의 분류를 이은 것입니다. (4)에서는 군이 근의 방향을 정하고, 근이 단순계를 정하며, 단순계가 그래프를 정한다는 것을 차례로 씁니다.
:::

:::hint
$\mathrm{H}_4$의 $4 \times 4$ 행렬에서 마지막 행과 열에는 대각성분 말고 $0$이 아닌 성분이 하나씩뿐입니다. 행렬식을 마지막 행으로 전개하면 앞의 두 행렬식으로 쓸 수 있습니다.
:::

:::hint
(4)의 (나)에서 (가)로 갈 때는 단순근의 방향을 단순근의 방향으로 보내는 사상을 $\operatorname{span} \Phi$ 위에서 만든 뒤, 직교 여공간의 정규직교 기저끼리 이으세요. 두 여공간의 차원은 왜 같을까요?
:::

:::proof
**(1)** *근계에서 오는 것.* $\mathrm{X}$가 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$, $\mathrm{F}_4$ 가운데 하나라 하자. [[classical-root-systems|고전형 근계]]의 (1)과 (3)의 (i), [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (1)–(4)에 의해, 같은 이름의 형의 근계 $\Phi$와 그 번호 붙인 밑 $\alpha_1, \dots, \alpha_n$으로서 딘킨 도형이 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 표의 도형인 것이 있다. $m(i, i) = 1$이고 $i \ne j$이면 $m(i, j) = \operatorname{ord}(s_{\alpha_i}s_{\alpha_j})$인 행렬을 $M$이라 하자. 콕세터 그래프의 (4)에 의해 $\Gamma_M$은 이 도형에서 화살표를 버리고 겹수 $1$, $2$를 표 $3$, $4$로 바꾼 것이고, 이것은 목록의 그래프 $\mathrm{X}$이다. 밑은 단순계이므로(단순계와 양근의 (4)) $M$은 단순계 $\{\alpha_1, \dots, \alpha_n\}$의 콕세터 행렬이고, 유한 반사군의 콕세터 표시의 (2)에 의해 $B_M$은 내적이다. 따라서 $\mathrm{X}$는 양의 정부호이다(양의 정부호 콕세터 그래프의 (2)).

*$\mathrm{I}_2(m)$.* $m$이 유한하므로 양의 정부호 콕세터 그래프의 (4)에 의해 양의 정부호이다.

*$\mathrm{H}_4$와 $\mathrm{H}_3$.* $\gamma = \tfrac{1 + \sqrt{5}}{2}$라 하자. [[label-five-inequality|표가 5 인 변의 부등식]]의 (1)에 의해 $\cos(\pi/5) = \gamma/2$, $\gamma^2 = \gamma + 1$, $\gamma < \tfrac{5}{3}$이다. $\mathrm{H}_4$의 콕세터 행렬 $M$에서 $(i, j)$ 성분이 $B_M(\alpha_i, \alpha_j)$인 행렬은
$$
A = \begin{pmatrix}
1 & -\frac{\gamma}{2} & 0 & 0 \\
-\frac{\gamma}{2} & 1 & -\frac{1}{2} & 0 \\
0 & -\frac{1}{2} & 1 & -\frac{1}{2} \\
0 & 0 & -\frac{1}{2} & 1
\end{pmatrix}
$$
이다. $k$번째 앞 주 소행렬의 행렬식을 $d_k$라 하자. $d_1 = 1$이고
$$
d_2 = 1 - \frac{\gamma^2}{4} = \frac{3 - \gamma}{4}
$$
이다. $k = 3, 4$이면 마지막 행에서 $0$이 아닌 성분은 마지막 두 개 $-\tfrac{1}{2}$, $1$뿐이고, 이 행으로 전개하면 $d_k = d_{k-1} - \tfrac{1}{4}d_{k-2}$이다. 따라서
$$
\begin{aligned}
d_3 &= \frac{3 - \gamma}{4} - \frac{1}{4} = \frac{2 - \gamma}{4}, \\
d_4 &= \frac{2 - \gamma}{4} - \frac{3 - \gamma}{16} = \frac{5 - 3\gamma}{16}
\end{aligned}
$$
이다. $\gamma < \tfrac{5}{3} < 2$이므로 $d_1, d_2, d_3, d_4$는 모두 양수이고, [[sylvester-criterion|실베스터 판정법]]의 (2)에 의해 $A$는 양의 정부호이다. 곧 $\mathrm{H}_4$는 양의 정부호이다. $\mathrm{H}_3$의 행렬은 $A$의 세 번째 앞 주 소행렬이므로 같은 판정법의 (1)의 (iii)에 의해 양의 정부호이다.

**(2)** [[finite-coxeter-groups-are-positive-definite|콕세터 군이 유한한 것은 형식이 내적일 때이다]]의 (1)에 의해 $W$가 유한군인 것은 정확히 $\Gamma_M$이 양의 정부호일 때이고, 양의 정부호 콕세터 그래프의 (3)에 의해 이것은 정확히 모든 연결 성분 위의 부분이 양의 정부호일 때이다. 연결 성분 위의 부분은 연결되어 있다. 연결된 그래프가 양의 정부호이면 [[classification-of-positive-definite-coxeter-graphs|양의 정부호 콕세터 그래프의 분류]]의 (1)에 의해 목록의 그래프 꼭 하나와 동형이고, 거꾸로 목록의 그래프와 동형이면 (1)에 의해 양의 정부호이다. $M$이 기약이면 연결 성분은 전체 하나이다.

**(3)** 꼭짓점 집합이 서로소가 되도록 $\mathrm{X}^{(1)}, \dots, \mathrm{X}^{(r)}$의 꼭짓점의 이름을 바꾸어 합치면 꼭짓점이 $n$개인 표가 붙은 그래프가 되고, 그 연결 성분은 합친 $r$개의 꼭짓점 집합이다. 콕세터 그래프의 (2)에 의해 이 그래프는 크기가 $n$인 어떤 콕세터 행렬 $M$의 $\Gamma_M$과 동형이다. (2)에 의해 $M$의 표준 계의 군은 유한군이므로 $B_M$은 $V_M$ 위의 내적이다. $\dim V_M = n \le \dim E$이므로 $V_M$의 정규직교 기저를 $E$의 길이 $n$인 정규직교 열로 보내는 직교사상 $J : V_M \to E$가 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1), 직교사상의 (3)). $v_i = J(\alpha_i)$라 하면 $v_1, \dots, v_n$은 일차독립이고 $\langle v_i, v_j \rangle = B_M(\alpha_i, \alpha_j)$이다. 콕세터 군이 유한한 것은 형식이 내적일 때이다의 (3)에 의해 $\{v_1, \dots, v_n\}$을 단순계로 갖는 반사 근계 $\Phi \subseteq E$가 있고, $(W(\Phi); s_{v_1}, \dots, s_{v_n})$은 $M$의 콕세터 계이다. 이것은 $\{v_1, \dots, v_n\}$의 콕세터 행렬의 콕세터 계이기도 하므로 그 행렬은 $M$이다([[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (6)). 계수는 단순근의 개수 $n$이다.

**(4)** $\hat{x}$, $\hat{\Phi}$는 반사 근계의 것이다. 먼저 다음을 보인다. $(*)$ $T : E \to E'$이 전단사인 직교사상이고 $\{T \circ w \circ T^{-1} : w \in W(\Phi)\} = W(\Phi')$이면, $\Delta$와 $\Delta'$의 원소의 개수는 같고, 그 개수가 $1$ 이상이면 $\Delta$와 $\Delta'$에 어떻게 번호를 붙여도 두 콕세터 그래프는 동형이다.

$\alpha \in \Phi$이면 $T \circ s_\alpha \circ T^{-1} = s_{T\alpha}$이고([[root-system|근계]]의 (1)의 (iv)) 이것은 $W(\Phi')$에 속하므로, 유한 반사군의 콕세터 표시의 (4)에 의해 $T\alpha$를 길이 $1$로 고친 것은 $\hat{\Phi}'$에 속한다. $T$는 길이를 보존하므로 $T(\hat{\Phi}) \subseteq \hat{\Phi}'$이고, $T^{-1}$에 같은 말을 하면 $T(\hat{\Phi}) = \hat{\Phi}'$이다. 단순계와 양근의 (5)와 (7)에 의해 $T(\hat{\Delta})$와 $\hat{\Delta}'$은 둘 다 $\hat{\Phi}'$의 단순계이고, [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (5)에 의해 $w(T(\hat{\Delta})) = \hat{\Delta}'$인 $w \in W(\Phi')$이 있다($W(\hat{\Phi}') = W(\Phi')$이다). $u = w \circ T$는 $\hat{\Delta}$를 $\hat{\Delta}'$으로 보내는 전단사인 직교사상이다. 그러므로 두 단순계의 원소의 개수는 같다. 이 개수를 $n \ge 1$이라 하고 $\Delta = \{\alpha_1, \dots, \alpha_n\}$, $\Delta' = \{\alpha'_1, \dots, \alpha'_n\}$이라 하면, $u(\hat{\alpha}_i) = \hat{\alpha}'_{\rho(i)}$인 치환 $\rho$가 있다. $u \circ s_{\alpha_i} \circ u^{-1} = s_{\alpha'_{\rho(i)}}$이고, $u$로 켤레를 취하는 것은 $W(\Phi)$에서 $W(\Phi')$으로의 동형사상이므로 $s_{\alpha_i}s_{\alpha_j}$와 $s_{\alpha'_{\rho(i)}}s_{\alpha'_{\rho(j)}}$의 위수는 같다. 콕세터 그래프의 (2)에 의해 두 콕세터 그래프는 동형이다.

$E' = E$, $\Phi' = \Phi$, $T = i_E$에 $(*)$를 쓰면 $\Phi$의 두 단순계의 콕세터 그래프는 번호를 어떻게 붙여도 동형이다. $\Delta$의 콕세터 행렬의 형식은 내적이므로(유한 반사군의 콕세터 표시의 (2)) 그 그래프는 양의 정부호이고 연결 성분은 모두 목록의 그래프의 형이다. 동형인 그래프에서 $\mathrm{X}$형 성분의 개수는 같으므로 $c_{\mathrm{X}}(\Phi)$는 고르는 방법에 따라 달라지지 않는다.

*(가)이면 (나)이다.* $T$는 선형인 전단사이므로 $\dim E = \dim E'$이다. $(*)$에 의해 두 단순계는 모두 공집합이거나, 콕세터 그래프가 동형이다. 어느 경우에나 $c_{\mathrm{X}}(\Phi) = c_{\mathrm{X}}(\Phi')$이다.

*(나)이면 (가)이다.* 단순근의 개수는 모든 연결 성분의 꼭짓점의 개수의 합이므로 $\Delta$와 $\Delta'$의 원소의 개수는 같다. 이것을 $n$이라 하자. $n \ge 1$이면 양의 정부호 콕세터 그래프의 분류의 (2)에 의해 두 콕세터 그래프는 동형이고, 콕세터 그래프의 (2)에 의해 $\Delta'$의 번호를 바꾸어 $\Delta$와 $\Delta'$의 콕세터 행렬이 같은 $M$이 되게 할 수 있다. 유한 반사군의 콕세터 표시의 (2)의 사상을 $\iota : V_M \to E$, $\iota' : V_M \to E'$이라 하면, 둘은 $B_M$을 내적으로 옮기고 상은 각각 $\operatorname{span} \Phi$와 $\operatorname{span} \Phi'$이다. 그러므로 $\iota(v)$를 $\iota'(v)$로 보내는 사상 $T_0 : \operatorname{span} \Phi \to \operatorname{span} \Phi'$은 전단사인 직교사상이고 $T_0(\hat{\alpha}_i) = \hat{\alpha}'_i$이다. $n = 0$이면 두 공간은 $\{0\}$이고 $T_0$은 $0$을 $0$으로 보내는 사상이라 한다.

[[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\operatorname{span} \Phi$와 $\operatorname{span} \Phi'$의 직교 여공간의 차원은 둘 다 $\dim E - n$이다. $\operatorname{span} \Phi$의 정규직교 기저와 그 직교 여공간의 정규직교 기저를 이어 붙이면 $E$의 정규직교 기저이다. 앞의 것을 $T_0$으로 옮긴 것과 $\operatorname{span} \Phi'$의 직교 여공간의 정규직교 기저를 이어 붙인 것은 $E'$의 정규직교 기저이다. 앞의 기저를 뒤의 기저로 보내는 선형사상 $T : E \to E'$은 직교사상이고 동형사상이며(직교사상의 (7)) $\operatorname{span} \Phi$ 위에서 $T_0$과 같다. 따라서 모든 $i$에서 $T \circ s_{\alpha_i} \circ T^{-1} = s_{\alpha'_i}$이다. $W(\Phi)$는 $s_{\alpha_1}, \dots, s_{\alpha_n}$이, $W(\Phi')$은 $s_{\alpha'_1}, \dots, s_{\alpha'_n}$이 생성하므로(단순 반사가 생성하는 반사군의 (3)) $T$로 켤레를 취하면 $W(\Phi)$는 $W(\Phi')$으로 간다.
:::

## 예시와 반례

:::example[생성원이 셋인 유한 콕세터 군]
꼭짓점이 셋인 그래프의 연결 성분의 크기는 $3$이거나, $2$와 $1$이거나, $1$이 셋입니다. 연결된 것은 $\mathrm{A}_3$, $\mathrm{B}_3$, $\mathrm{H}_3$뿐입니다. 나머지는 연결된 두 점의 그래프에 $\mathrm{A}_1$을 더한 것과 $\mathrm{A}_1$이 셋인 것입니다. 두 점의 그래프의 표는 $3$ 이상의 어떤 정수이든 되므로 이쪽은 무한히 많고, 정다각형을 밑면으로 하는 각기둥에서 나타납니다. 연결된 셋은 정다면체에서 나타납니다.
:::

:::example[한 줄짜리 그래프의 표를 바꾸어 보기]
꼭짓점이 셋인 줄의 두 표가 $p$, $q$이면 유한한 것은 $\{p, q\}$가 $\{3, 3\}$, $\{3, 4\}$, $\{3, 5\}$일 때뿐입니다. $\{3, 6\}$이면 $(i, j)$ 성분이 $B_M(\alpha_i, \alpha_j)$인 행렬의 행렬식은
$$
\begin{aligned}
&1 - \cos^2\frac{\pi}{3} - \cos^2\frac{\pi}{6} \\
&\quad = 1 - \frac{1}{4} - \frac{3}{4} = 0
\end{aligned}
$$
이어서 양의 정부호가 아니고, $\{4, 4\}$에서도 $1 - \tfrac{1}{2} - \tfrac{1}{2} = 0$입니다. 두 경우는 평면을 정삼각형이나 정사각형으로 빈틈없이 채운 무늬에 대응합니다. 유한한 세 경우의 표가 정다면체의 유형에 나오는 수와 같은 것은 우연이 아닙니다.
:::

:::counterexample[표가 모두 유한해도 군은 무한할 수 있다]
$m(1, 2) = m(2, 3) = m(1, 3) = 3$인 그래프는 삼각형입니다. 표에 $\infty$가 없고 생성원 둘이 만드는 부분군은 모두 원소가 $6$개이지만, 목록에 사이클이 든 그래프가 없으므로 (2)에 의해 $W$는 무한군입니다. 직접 보아도 $B(\alpha_1 + \alpha_2 + \alpha_3, \alpha_1 + \alpha_2 + \alpha_3) = 3 - 6 \cdot \tfrac{1}{2} = 0$이어서 $B$는 내적이 아닙니다.
:::

:::counterexample[차원을 빼고 그래프만 견주면]
(4)에서 $\dim E = \dim E'$을 뺄 수 없습니다. 직선 위의 $\{1, -1\}$과 평면 위의 $\{(1, 0), (-1, 0)\}$은 콕세터 그래프가 모두 $\mathrm{A}_1$이고 군의 원소도 둘씩이지만, 두 공간 사이에 전단사인 직교사상이 없습니다. 평면에서는 $(0, 1)$ 방향이 움직이지 않습니다.
:::

## 확인 질문

:::check[생성원이 다섯인 기약인 유한 콕세터 계의 형을 모두 적으면?]
$\mathrm{A}_5$, $\mathrm{B}_5$, $\mathrm{D}_5$의 셋입니다. $\mathrm{E}$형은 꼭짓점이 $6$개부터이고, $\mathrm{F}_4$와 $\mathrm{H}_4$는 $4$개, $\mathrm{I}_2(m)$은 $2$개입니다.
:::

:::check[$m(1, 2) = 5$, $m(2, 3) = m(3, 4) = m(4, 5) = 3$이고 나머지가 $2$인 콕세터 군은 유한한가?]
아닙니다. 그래프는 꼭짓점이 다섯인 줄이고 표 $5$가 있습니다. 목록에서 표가 $5$인 변이 든 것은 $\mathrm{H}_3$, $\mathrm{H}_4$, $\mathrm{I}_2(5)$뿐이고 꼭짓점이 다섯인 것은 없습니다. 증명의 점화식을 한 번 더 쓰면 $d_5 = d_4 - \tfrac{1}{4}d_3 = \tfrac{5 - 3\gamma - 2 + \gamma}{16} = \tfrac{3 - 2\gamma}{16}$이고, $\gamma > \tfrac{3}{2}$이므로 음수입니다.
:::
