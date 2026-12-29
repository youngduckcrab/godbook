---
title: 결정학적 콕세터 군
title_en: Crystallographic Coxeter Groups
aliases: [결정학적 조건, 결정학적 유한 반사군, 바일 군이 되는 콕세터 계, 정수 행렬로 쓰는 반사군, crystallographic condition, crystallographic Coxeter groups, Weyl groups among finite Coxeter groups]
kind: theorem
field: group-theory
msc: ["20F55", "17B22"]
level: undergrad
summary: "유한 콕세터 계가 어떤 근계의 바일 군과 단순 반사로 나타나는 것은 위수가 모두 2, 3, 4, 6인 것과 같고, 기하 표현의 행렬을 한꺼번에 정수 행렬로 만들 수 있는 것과도 같다. 기약인 것 가운데 이 조건에 걸리는 것은 표가 5인 두 외톨이와 평면의 대부분의 이면체군이다."
requires: [coxeter-system, coxeter-graph, positive-definite-coxeter-graph, classification-of-positive-definite-coxeter-graphs, classification-of-finite-coxeter-groups, geometric-form-of-a-coxeter-matrix, coxeter-presentation-of-a-finite-reflection-group, simple-system-of-a-reflection-root-system, trigonometric-values-and-pi-estimates, root-system, base-of-a-root-system, weyl-group-of-a-root-system, cartan-matrix-of-a-root-system, exceptional-root-systems, classification-of-connected-dynkin-diagrams, matrix-in-bases, determinant-and-trace-of-linear-map]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.10절 The crystallographic condition, p.14–15"
    checked: original
    note: "출처는 조건을 정수 성분의 카르탕 행렬이 있는 것으로 정하고, 위수가 2, 3, 4, 6 인 것과 같다는 것과, 기약인 유한 콕세터 군 가운데 H₃, H₄, I₂(m)(m = 5 이거나 m ≥ 7)형만 바일 군이 아니라는 것을 적는다. (2)가 이 문장이다. 여기서 (나)는 콕세터 계로서의 말이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2.1절 Addendum — Crystallography, p.18–19"
    checked: original
    note: "출처는 격자를 보존하는 유한 반사군을 바일 군이라 하고, 정수 기저에 관한 대각합이 정수라는 것에서 위수의 조건을 얻는다. (다)에서 (가)로 가는 증명은 이 생각이고 대각합의 값을 계산해 채웠다. (가)에서 (나)로는 출처가 그래프가 숲이라는 것으로 근의 길이를 고치고, 여기서는 분류와 이미 만든 근계를 쓴다."
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1.11절, p.15; 1.20절, p.19"
    checked: original
    note: "출처는 4cos²(π/m) 이 모두 정수인 콕세터 군을 integral 이라 부르고, 위수가 2, 3, 4, 6, ∞ 인 것과 같다고 적는다. 유한하다는 조건 없이 하는 정의이다. 1.20 은 기약이고 유한하며 integral 인 콕세터 군의 형의 목록을 증명 없이 적고 이들을 바일 군이라 부른다. (2)의 앞의 목록과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 형과 목록의 그래프는 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]], 기약은 [[coxeter-graph|콕세터 그래프]], $V_M$, 단순근 $\alpha_i$, 기하 표현 $\sigma : W \to GL(V_M)$은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 것이다. 근계는 [[root-system|근계]], 밑은 [[base-of-a-root-system|근계의 밑]], $W(\Phi)$는 [[weyl-group-of-a-root-system|근계의 바일 군]], 기저 $\mathcal{B}$에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이다. $n$은 $1$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이며 **$W$는 유한군이다**.

다음이 성립한다.

1. (**결정학적 조건**) 다음 세 조건은 서로 동치이다.
   - (가) $i \ne j$인 모든 $i$, $j$에서 $m(i, j) \in \{2, 3, 4, 6\}$이다.
   - (나) 근계 $\Phi$와 그 밑 $\{\beta_1, \dots, \beta_n\}$($\beta_i$는 서로 다르다)이 있어 $(W(\Phi); s_{\beta_1}, \dots, s_{\beta_n})$이 $M$의 콕세터 계이다.
   - (다) $V_M$의 기저 $\mathcal{B}$가 있어 모든 $w \in W$에서 $[\sigma(w)]_{\mathcal{B}}$의 성분이 모두 정수이다.
2. (**기약인 것**) $M$이 기약이라 하자. $M$이 (1)의 조건을 만족하는 것은 정확히 $M$이 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{I}_2(6)$ 가운데 하나의 형일 때이다. 만족하지 않는 것은 정확히 $\mathrm{H}_3$, $\mathrm{H}_4$형과, $m = 5$이거나 $m \ge 7$인 $\mathrm{I}_2(m)$형이다.
:::

:::english
Coxeter systems, types and the graphs of the list, irreducibility, $V_M$, the simple roots $\alpha_i$, the geometric representation $\sigma : W \to GL(V_M)$, root systems, bases, $W(\Phi)$ and the matrix $[T]_{\mathcal{B}}$ with respect to a basis $\mathcal{B}$ are as in their entries. $n \ge 1$ is an integer, $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ of size $n$, and **$W$ is finite**.

The following hold.

(1) (**The crystallographic condition**) The following are equivalent: (a) $m(i, j) \in \{2, 3, 4, 6\}$ for all $i \ne j$; (b) there are a root system $\Phi$ and a base $\{\beta_1, \dots, \beta_n\}$ of it, with distinct $\beta_i$, such that $(W(\Phi); s_{\beta_1}, \dots, s_{\beta_n})$ is a Coxeter system of $M$; (c) there is a basis $\mathcal{B}$ of $V_M$ such that all entries of $[\sigma(w)]_{\mathcal{B}}$ are integers for every $w \in W$.

(2) (**The irreducible ones**) Let $M$ be irreducible. Then $M$ satisfies the conditions of (1) if and only if it is of type $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$ or $\mathrm{I}_2(6)$. It fails them if and only if it is of type $\mathrm{H}_3$, $\mathrm{H}_4$ or $\mathrm{I}_2(m)$ with $m = 5$ or $m \ge 7$.
:::

## 직관

모눈종이의 무늬를 한 바퀴의 $5$분의 $1$만큼 돌려 제자리에 겹칠 수는 없습니다. 바닥을 되풀이해 채우는 무늬의 회전은 한 바퀴를 $2$, $3$, $4$, $6$으로 나눈 것뿐입니다. 리 대수의 근계에서 두 단순 반사의 곱의 위수가 $2$, $3$, $4$, $6$뿐이었던 것도 같은 까닭입니다. 둘 다 "정수 좌표를 정수 좌표로 보낸다"는 조건에서 나옵니다.

확인하는 수는 대각합 하나입니다. 정수 행렬의 대각합은 정수이고, 대각합은 기저를 바꾸어도 그대로입니다. 두 거울의 반사를 이어 한 것은 평면의 회전이고, 그 대각합에는 회전각의 코사인의 두 배가 들어 있습니다. 이것이 정수가 되는 각은 몇 개뿐입니다.

거꾸로 위수가 모두 $2$, $3$, $4$, $6$이면 정수로 쓸 수 있는가 하는 물음은 저절로 답이 나오지 않습니다. 단순근의 길이를 알맞게 고쳐야 하고, 그래프에 사이클이 있으면 길이를 한 바퀴 돌아 맞추는 데서 걸릴 수도 있습니다. 여기서는 분류가 답을 줍니다. 남은 그래프는 모두 이미 근계가 있는 것들입니다.

## 증명

:::idea
(나)에서 (다)로는 밑을 기저로 잡습니다. (다)에서 (가)로는 $\sigma_i\sigma_j$의 대각합이 $n - 4 + 4\cos^2(\pi/m)$이라는 것을 계산합니다. (가)에서 (나)로는 그래프의 성분이 모두 딘킨 도형에서 나오는 것임을 분류로 확인하고, 그 형의 성분을 갖는 근계를 가져옵니다.
:::

:::hint
$a, b \in V$일 때 $v$를 $B(a, v)b$로 보내는 사상의 대각합은 $B(a, b)$입니다. $\sigma_i\sigma_j$를 이런 사상 몇 개의 합으로 써 보세요.
:::

:::hint
$2 \le m$이고 $4\cos^2(\pi/m)$이 정수이면 그 값은 $0$, $1$, $2$, $3$ 가운데 하나입니다. $\cos(\pi/m)$은 $m$이 커지면 커집니다.
:::

:::proof
$V = V_M$, $B = B_M$, $\sigma_i = \sigma(s_i)$로 쓴다. $W$가 유한군이므로 $s_is_j$의 위수인 $m(i, j)$는 모두 유한하다(콕세터 행렬의 쌍선형 형식과 기하 표현의 (5)).

**(1)** *(나)이면 (다)이다.* $E$를 $\Phi$가 들어 있는 내적공간이라 하자. 밑은 단순계이므로([[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (4)) $\{\beta_1, \dots, \beta_n\}$은 단순계이고, $(W(\Phi); s_{\beta_1}, \dots, s_{\beta_n})$은 그 콕세터 행렬의 콕세터 계이면서 $M$의 콕세터 계이다. 콕세터 행렬의 쌍선형 형식과 기하 표현의 (6)에 의해 두 행렬은 같다. [[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (2)에 의해 $\iota(\alpha_i) = \hat{\beta}_i$이고 모든 $v \in V$에서 $\iota(\sigma_i(v)) = s_{\beta_i}(\iota(v))$인 단사인 선형사상 $\iota : V \to E$가 있고, 그 상은 $\operatorname{span} \Phi = E$이다. $b_i = \iota^{-1}(\beta_i)$로 두면 $\mathcal{B} = b_1, \dots, b_n$은 $V$의 기저이다. [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (1)에 의해 정수 $c_{ij}$가 있어 $s_{\beta_i}(\beta_j) = \beta_j - c_{ij}\beta_i$이므로 $\sigma_i(b_j) = b_j - c_{ij}b_i$이고, $[\sigma_i]_{\mathcal{B}}$의 성분은 정수이다. 모든 $w \in W$는 $s_1, \dots, s_n$ 몇 개의 곱이고 합성의 행렬은 행렬의 곱이므로(기저에 관한 선형사상의 행렬의 (4)와 (5)) $[\sigma(w)]_{\mathcal{B}}$의 성분도 정수이다.

*(다)이면 (가)이다.* $i \ne j$라 하고 $m = m(i, j)$, $c = \cos(\pi/m)$라 하자. $B(\alpha_i, \alpha_j) = -c$이고, 정의에 따라
$$
\begin{aligned}
\sigma_i(\sigma_j(v)) &= v - 2B(\alpha_j, v)\alpha_j \\
&\quad - 2B(\alpha_i, v)\alpha_i \\
&\quad + 4B(\alpha_i, \alpha_j)B(\alpha_j, v)\alpha_i
\end{aligned}
$$
이다. $a, b \in V$, $b = b_1\alpha_1 + \cdots + b_n\alpha_n$($b_k$는 실수)일 때 $v$를 $B(a, v)b$로 보내는 선형사상의 기저 $\alpha_1, \dots, \alpha_n$에 관한 행렬의 $(k, k)$ 성분은 $B(a, \alpha_k)b_k$이므로, 그 대각합은 $B(a, \alpha_1)b_1 + \cdots + B(a, \alpha_n)b_n = B(a, b)$이다. 대각합은 선형이고 항등사상의 대각합은 $n$이므로([[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (3)과 (5))
$$
\begin{aligned}
&\operatorname{tr}(\sigma_i\sigma_j) \\
&\quad = n - 2 - 2 \\
&\qquad + 4B(\alpha_i, \alpha_j)B(\alpha_j, \alpha_i) \\
&\quad = n - 4 + 4c^2
\end{aligned}
$$
이다. 대각합은 기저에 따라 달라지지 않으므로(같은 항목의 (1)) (다)에 의해 이 수는 정수이고, $4c^2$은 정수이다. $m \ge 2$는 유한하므로 $-1 < B(\alpha_i, \alpha_j) \le 0$, 곧 $0 \le c < 1$이다. 따라서 $4c^2 \in \{0, 1, 2, 3\}$이고 $c$는 $0$, $\tfrac{1}{2}$, $\tfrac{\sqrt{2}}{2}$, $\tfrac{\sqrt{3}}{2}$ 가운데 하나이다. 이 값은 차례로 $m = 2, 3, 4, 6$일 때의 $\cos(\pi/m)$이고([[trigonometric-values-and-pi-estimates|삼각함수의 값]]의 (1)과 (2), $\cos(\pi/2) = 0$), $2 \le m < m'$이면 $\cos(\pi/m) < \cos(\pi/m')$이므로(콕세터 행렬의 쌍선형 형식과 기하 표현의 (1)) $m \in \{2, 3, 4, 6\}$이다.

*(가)이면 (나)이다.* $\Gamma_M$의 서로 다른 연결 성분을 $C_1, \dots, C_r$이라 하자. $W$가 유한군이므로 [[classification-of-finite-coxeter-groups|유한 콕세터 군의 분류]]의 (2)에 의해 $C_k$ 위의 부분은 목록의 그래프 $\mathrm{X}^{(k)}$와 동형이다. (가)에 의해 표는 $3$, $4$, $6$뿐이므로 $\mathrm{X}^{(k)}$는 표 $5$가 든 $\mathrm{H}_3$, $\mathrm{H}_4$가 아니고, $\mathrm{I}_2(m)$이면 $m = 6$이다. $\mathrm{X}^{(k)}$가 $\mathrm{I}_2(6)$이면 $\mathrm{Y}^{(k)} = \mathrm{G}_2$, 아니면 $\mathrm{Y}^{(k)}$를 $\mathrm{X}^{(k)}$와 이름이 같은 [[classification-of-connected-dynkin-diagrams|딘킨 도형의 표]]의 도형이라 하자. $\mathrm{Y}^{(k)}$에서 화살표를 버리고 겹수 $1$, $2$, $3$을 표 $3$, $4$, $6$으로 바꾸면 $\mathrm{X}^{(k)}$이다.

[[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (6)의 (ii)에 의해 기약 성분의 형이 $\mathrm{Y}^{(1)}, \dots, \mathrm{Y}^{(r)}$인 근계 $\Phi$가 있다. $\Phi$의 번호 붙인 밑을 잡으면 딘킨 도형의 연결 성분 위의 부분도형은 기약 성분들의 딘킨 도형과 동형이다(카르탕 행렬과 딘킨 도형의 (5)와 (6)). 그러므로 이 밑의 콕세터 그래프의 연결 성분은 $\mathrm{X}^{(1)}, \dots, \mathrm{X}^{(r)}$형이고(콕세터 그래프의 (4)), 이 그래프와 $\Gamma_M$은 형마다 연결 성분의 개수가 같다. 두 그래프는 양의 정부호이므로(유한 콕세터 군의 분류의 (1)과 양의 정부호 콕세터 그래프의 (3)) [[classification-of-positive-definite-coxeter-graphs|양의 정부호 콕세터 그래프의 분류]]의 (2)에 의해 동형이다. 콕세터 그래프의 (2)에 의해 밑의 번호를 바꾸어 $\{\beta_1, \dots, \beta_n\}$의 콕세터 행렬이 $M$이 되게 할 수 있고, 유한 반사군의 콕세터 표시의 (1)에 의해 $(W(\Phi); s_{\beta_1}, \dots, s_{\beta_n})$은 $M$의 콕세터 계이다.

**(2)** 유한 콕세터 군의 분류의 (2)에 의해 $M$은 목록의 그래프 꼭 하나의 형이다. $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$, $\mathrm{F}_4$의 표는 $3$과 $4$뿐이므로 (가)가 성립한다. $\mathrm{H}_3$, $\mathrm{H}_4$에는 표 $5$가 있어서 (가)가 성립하지 않는다. $\mathrm{I}_2(m)$($m \ge 5$)에서 (가)는 $m = 6$이라는 것이다.
:::

## 예시와 반례

:::example[$\mathrm{B}_2$형: 단위벡터로는 정수가 아니지만]
$m(1, 2) = 4$이면 $B(\alpha_1, \alpha_2) = -\tfrac{\sqrt{2}}{2}$이고 $\sigma_1(\alpha_2) = \alpha_2 + \sqrt{2}\,\alpha_1$입니다. 단순근을 기저로 쓴 행렬에는 $\sqrt{2}$가 나타납니다. 기저를 $b_1 = \sqrt{2}\,\alpha_1$, $b_2 = \alpha_2$로 바꾸면
$$
\begin{aligned}
\sigma_1(b_2) &= b_2 + b_1, \\
\sigma_2(b_1) &= b_1 + 2b_2
\end{aligned}
$$
이고 $\sigma_1(b_1) = -b_1$, $\sigma_2(b_2) = -b_2$이므로 모두 정수입니다. (다)에서 기저를 고를 수 있게 한 까닭이 이것입니다.
:::

:::example[$\mathrm{H}_3$형의 대각합]
$m(1, 2) = 5$이고 $n = 3$이면 $\operatorname{tr}(\sigma_1\sigma_2) = -1 + 4\cos^2(\pi/5) = -1 + \gamma^2 = \gamma$입니다. 여기서 $\gamma = \tfrac{1 + \sqrt{5}}{2}$이고 $2\cos(\pi/5) = \gamma$입니다. 이 수는 무리수이므로 어떤 기저를 써도 $\sigma_1\sigma_2$의 행렬은 정수 행렬이 되지 않습니다. 유리수 행렬도 되지 않습니다.
:::

:::counterexample[유한하다는 조건을 빼면]
$n = 3$이고 $m(i, j)$($i \ne j$)가 모두 $3$인 콕세터 계는 (가)를 만족하지만 군이 무한합니다. 바일 군은 유한군이므로 (나)가 성립하지 않습니다. 이 군은 평면을 정삼각형으로 채운 무늬의 거울들이 만드는 군이고, 단순근을 기저로 쓰면 행렬의 성분이 모두 정수여서 (다)는 성립합니다.
:::

:::counterexample[곱하는 원소마다 위수를 보면]
(가)는 두 생성원의 곱의 위수에 관한 조건입니다. 결정학적인 콕세터 군에 위수가 $5$인 원소가 없다는 뜻은 아닙니다. $\mathrm{A}_4$형의 군은 $S_5$와 동형이고 위수가 $5$인 원소 $(1\ 2\ 3\ 4\ 5)$를 갖습니다. 이것은 생성원 네 개의 곱입니다. $4 \times 4$ 정수 행렬에는 위수가 $5$인 것이 있습니다.
:::

## 확인 질문

:::check[$m(1, 2) = 6$이고 $n = 2$일 때 (다)의 기저를 하나 들면?]
$b_1 = \sqrt{3}\,\alpha_1$, $b_2 = \alpha_2$입니다. $B(\alpha_1, \alpha_2) = -\tfrac{\sqrt{3}}{2}$이므로 $\sigma_1(b_2) = \alpha_2 + \sqrt{3}\,\alpha_1 = b_2 + b_1$, $\sigma_2(b_1) = \sqrt{3}(\alpha_1 + \sqrt{3}\,\alpha_2) = b_1 + 3b_2$입니다.
:::

:::check[그래프의 연결 성분이 $\mathrm{A}_2$형과 $\mathrm{H}_3$형인 콕세터 계는 (1)의 조건을 만족하는가?]
아닙니다. $\mathrm{H}_3$형 성분에 $m(i, j) = 5$인 두 생성원이 있으므로 (가)가 성립하지 않습니다. 연결 성분 하나라도 걸리면 전체가 걸립니다.
:::
