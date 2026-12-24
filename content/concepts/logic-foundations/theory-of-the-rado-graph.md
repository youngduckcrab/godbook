---
title: 라도 그래프의 이론
title_en: The theory of the Rado graph
aliases: [라도 그래프에서 참인 문장, 확장 공리의 이론, theory of the random graph, first-order theory of the Rado graph]
kind: theorem
field: logic-foundations
msc: ["03C35", "05C63"]
level: undergrad
summary: 확장 공리의 이론은 가산 범주적이고 모든 문장을 가른다. 그래서 그래프의 언어의 문장이 라도 그래프에서 참인 것은 정확히 확장 공리의 귀결일 때이고, 콤팩트성에 의해 그때는 확장 공리 유한 개, 나아가 꼭짓점이 충분히 많다는 문장과 확장 공리 하나만으로 귀결된다.
requires: [satisfaction-depends-on-free-variables, validity-and-entailment-first-order, theory-and-elementary-equivalence, theories-that-decide-every-sentence, countably-categorical-theory, compactness-with-parameters, formula-with-parameters, sentences-about-size, isomorphic-structures, substructure, orders-and-graphs-as-structures, extension-axioms-for-graphs, rado-graph, uniqueness-of-the-rado-graph, graph, free-variables-and-sentences, finite-set, countably-infinite-set]
proof: full
sources:
  - ref: cameron-random-graph
    loc: "1.5 Homogeneity and categoricity 절, ℵ0-categorical 의 정의, p.8, Proposition 11 과 그 증명, p.9; 1.6 First-order theory of random graphs 절, Theorem 6 의 (b), (c)와 증명의 첫 문단, p.10"
    checked: original
    note: "Proposition 11 이 (1)의 가산 범주적이라는 부분이다. 출처의 정의는 구조에 대한 것(M 과 같은 문장을 만족시키는 가산 구조가 모두 M 과 동형이다)이고 이 항목은 이론에 대한 것이다. Theorem 6 의 (b) ⇔ (c)가 (2)의 (가) ⇔ (나)이며, 출처는 괴델–헨킨의 완전성 정리와 문장 σ_{m,n} 이 R 을 공리화한다는 것에서 바로 나온다고 적는다. (2)의 (나)에서 (다)로 가는 단계는 같은 정리의 (c) ⇒ (a)의 증명에 'the deduction of θ involves only a finite set Σ of sentences σm,n' 으로 나온다. p.8 은 라도 그래프가 유한 그래프 전체의 프라이세 극한이라고 적는데 이 강의는 그 개념을 다루지 않는다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Random graphs 절, 공리, relational.tex:222–234, Corollary corol_RG_omegacat, relational.tex:283–285, 연습문제 unionedisgiunta, relational.tex:312–319, 그 뒤의 연습문제, 347–352; Dense linear orders 절, Proposition thm_categorical->complete 와 그 증명, relational.tex:149–157"
    checked: original
    note: "Corollary corol_RG_omegacat 가 (1)이다('ω-categorical (and therefore complete)'). 출처는 유한한 모형이 없고 어떤 크기에서 범주적인 이론이 완전하다는 일반 명제에서 이것을 얻고, 이 항목은 가산 범주적 이론과 보트의 판정을 인용한다. 연습문제 unionedisgiunta 는 확장 공리의 모형 둘을 변 없이 합친 그래프가 확장 공리의 모형이 아님을 보이라고 한다. 반례 '라도 그래프 두 개를 나란히 놓기'가 그 경우이다. 347–352행의 연습문제는 T_rg 가 비가산인 어느 크기에서도 범주적이 아님을 보이라고 한다. 확인 질문 '정의역이 비가산인 $T_{\\mathrm{rg}}$의 모형에서 참인 $L_{\\mathrm{gr}}$-문장은 라도 그래프에서도 참인가?'는 그런 모형에서도 참인 문장은 같다는 것이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, 논리적 귀결 $\Gamma \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. 이론 $\operatorname{Th}(\mathfrak{M})$과 초등 동치는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이며, 가산 범주적은 [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 것이다. $A_{\ge n}$은 [[sentences-about-size|크기를 말하는 문장]]의 것이고, $L_{\mathrm{gr}}$, $T_{\mathrm{gr}}$, 논리식 $\delta_2$, 그래프를 구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이며, $\mathrm{Ext}_{m,n}$과 $T_{\mathrm{rg}}$는 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이다. $\mathfrak{G}_{\mathrm{Ra}}$는 [[rado-graph|라도 그래프]]의 것이고, 동형은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]], 부분구조는 [[substructure|부분구조와 매장]]의 것이다.

다음이 성립한다.

1. (모든 문장을 가른다) $T_{\mathrm{rg}}$의 모형의 정의역은 모두 무한집합이고, $T_{\mathrm{rg}}$는 가산 범주적이며 모든 문장을 가른다. 따라서 $T_{\mathrm{rg}}$의 모형은 정의역이 가산이 아닌 것까지 모두 서로 초등 동치이고, 모든 $\mathfrak{M} \models T_{\mathrm{rg}}$에서
   $$
   \begin{aligned}
   \{A : T_{\mathrm{rg}} \models A\} &= \operatorname{Th}(\mathfrak{M}) \\
   &= \operatorname{Th}(\mathfrak{G}_{\mathrm{Ra}})
   \end{aligned}
   $$
   이다. 여기서 $A$는 $L_{\mathrm{gr}}$-문장이다.
2. (라도 그래프에서 참이라는 것) $L_{\mathrm{gr}}$-문장 $A$에 대하여 다음은 서로 동치이다.
   - (가) $\mathfrak{G}_{\mathrm{Ra}} \models A$이다.
   - (나) $T_{\mathrm{rg}} \models A$이다.
   - (다) $0$ 이상인 정수의 순서쌍의 유한집합 $S$로서
     $$
     \begin{aligned}
     &T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{m,n} : (m, n) \in S\} \\
     &\quad \models A
     \end{aligned}
     $$
     인 것이 있다.
   - (라) $T_{\mathrm{gr}} \cup \{A_{\ge 2k}, \mathrm{Ext}_{k,k}\} \models A$인 자연수 $k$가 있다.

   $\mathfrak{G}_{\mathrm{Ra}} \not\models A$이면 $\mathfrak{G}_{\mathrm{Ra}} \models \neg A$이므로 $\neg A$에 대하여 (나), (다), (라)가 성립한다.
3. (라도 그래프에서 참인 문장) 다음 문장들은 $\mathfrak{G}_{\mathrm{Ra}}$에서 참이다.
   - (i) $\forall x_1 \forall x_2\, \delta_2$. $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{1,0}, \mathrm{Ext}_{2,0}\}$의 모형에서는 어느 두 꼭짓점 $u$, $v$에나 둘 모두와 인접한 꼭짓점이 있고, 이 문장이 참이다.
   - (ii) 그래프 $G$마다, 모든 $\mathfrak{M} \models T_{\mathrm{gr}}$에서 "$\mathfrak{M} \models A$인 것은 정확히 $G$를 구조로 본 것과 동형인 $\mathfrak{M}$의 부분구조가 있을 때"인 $L_{\mathrm{gr}}$-문장 $A$가 있다. 그런 $A$는 $\mathfrak{G}_{\mathrm{Ra}}$에서 참이다.
:::

:::english
1. (Every sentence is decided) All models of $T_{\mathrm{rg}}$ have infinite domain, and $T_{\mathrm{rg}}$ is countably categorical and decides every sentence. Hence all models of $T_{\mathrm{rg}}$, including those with uncountable domain, are elementarily equivalent, and for every $\mathfrak{M} \models T_{\mathrm{rg}}$
   $$
   \begin{aligned}
   \{A : T_{\mathrm{rg}} \models A\} &= \operatorname{Th}(\mathfrak{M}) \\
   &= \operatorname{Th}(\mathfrak{G}_{\mathrm{Ra}}),
   \end{aligned}
   $$
   where $A$ ranges over $L_{\mathrm{gr}}$-sentences.
2. (Truth in the Rado graph) For an $L_{\mathrm{gr}}$-sentence $A$ the following are equivalent.
   - (a) $\mathfrak{G}_{\mathrm{Ra}} \models A$.
   - (b) $T_{\mathrm{rg}} \models A$.
   - (c) There is a finite set $S$ of ordered pairs of integers $\ge 0$ with
     $$
     \begin{aligned}
     &T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{m,n} : (m, n) \in S\} \\
     &\quad \models A.
     \end{aligned}
     $$
   - (d) There is a natural number $k$ with $T_{\mathrm{gr}} \cup \{A_{\ge 2k}, \mathrm{Ext}_{k,k}\} \models A$.

   If $\mathfrak{G}_{\mathrm{Ra}} \not\models A$, then $\mathfrak{G}_{\mathrm{Ra}} \models \neg A$, so (b), (c), (d) hold for $\neg A$.
3. (Sentences true in the Rado graph) The following sentences are true in $\mathfrak{G}_{\mathrm{Ra}}$.
   - (i) $\forall x_1 \forall x_2\, \delta_2$. In a model of $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{1,0}, \mathrm{Ext}_{2,0}\}$ any two vertices $u$, $v$ have a vertex adjacent to both, and this sentence is true.
   - (ii) For every graph $G$ there is an $L_{\mathrm{gr}}$-sentence $A$ such that for every $\mathfrak{M} \models T_{\mathrm{gr}}$ we have $\mathfrak{M} \models A$ if and only if some substructure of $\mathfrak{M}$ is isomorphic to $G$ regarded as a structure. Every such $A$ is true in $\mathfrak{G}_{\mathrm{Ra}}$.
:::

## 직관

확장 공리는 모두 같은 꼴의 문장입니다. 그런데 이 문장들이 그래프의 언어로 적은 모든 물음의 답을 정합니다. 가산인 모형이 하나뿐이므로, 어떤 문장이 한 모형에서 참이고 다른 모형에서 거짓이 되는 일이 생기지 않기 때문입니다.

확장 공리는 무한히 많지만 물음 하나에 답하는 데에는 유한 개로 충분합니다. 책장에 책이 끝없이 꽂혀 있어도 한 문제를 푸는 데 펼친 책은 몇 권뿐인 것과 같습니다. 유한 개라는 이 사실이 있어서 무한한 라도 그래프에서 참인 문장이 유한한 그래프에 관해서도 무언가를 말해 줍니다.

## 증명

:::idea
(1)은 [[uniqueness-of-the-rado-graph|라도 그래프의 유일성과 균질성]]의 (3)과 보트의 판정을 이은 것이다. (2)의 (나)에서 (다)로 갈 때 콤팩트성을 쓰고, (다)에서 (라)로 갈 때는 꼭짓점이 충분히 많으면 큰 확장 공리가 작은 확장 공리를 귀결한다는 것을 쓴다.
:::

:::hint[1]
이론이 모든 문장을 가른다는 것을 보이려면 가산 범주적이라는 것 말고 모형의 크기에 대해 무엇을 알아야 합니까?
:::

:::hint[2]
$T_{\mathrm{rg}} \models A$이면 $T_{\mathrm{rg}}$의 어떤 유한 부분집합이 $A$를 귀결합니다. 그 유한 부분집합에 들어 있는 확장 공리들의 $m$, $n$ 가운데 가장 큰 것을 보십시오.
:::

:::proof
**(1)** [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (3)에 의해 $T_{\mathrm{rg}}$의 모형의 정의역은 무한집합이다. [[rado-graph|라도 그래프]]의 (5)에 의해 정의역이 가산 무한인 모형이 있고, [[uniqueness-of-the-rado-graph|라도 그래프의 유일성과 균질성]]의 (3)에 의해 그런 두 모형은 동형이다. 따라서 $T_{\mathrm{rg}}$는 가산 범주적이고, [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 (1)의 (i)에 의해 모든 문장을 가른다. $T_{\mathrm{rg}}$는 만족가능하므로 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (2)에 의해 모형은 모두 서로 초등 동치이고 등식이 성립한다. $\mathfrak{G}_{\mathrm{Ra}}$도 모형이다.

**(2)** (가) ⇔ (나)는 (1)의 등식이다.

(나) ⇒ (다): [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 $T_{\mathrm{rg}}$의 유한 부분집합 $\Gamma_0$으로서 $\Gamma_0 \models A$인 것이 있다. $\Gamma_0$의 원소 가운데 $T_{\mathrm{gr}}$의 원소가 아닌 것은 유한 개의 확장 공리이다. 이들을 $\mathrm{Ext}_{m,n}$으로 적는 순서쌍 $(m, n)$을 하나씩 모은 유한집합을 $S$라 하면 $\Gamma_0 \subseteq T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{m,n} : (m, n) \in S\}$이므로 (다)가 성립한다.

(다) ⇒ (라): 모든 $(m, n) \in S$에서 $m \le k$이고 $n \le k$인 자연수 $k$를 잡는다. $\mathfrak{M}$이 $T_{\mathrm{gr}} \cup \{A_{\ge 2k}, \mathrm{Ext}_{k,k}\}$의 모형이면 그래프의 확장 공리의 (2)에 의해 모든 $(m, n) \in S$에서 $\mathfrak{M} \models \mathrm{Ext}_{m,n}$이므로 $\mathfrak{M} \models A$이다.

(라) ⇒ (나): $T_{\mathrm{rg}}$의 모형의 정의역은 무한집합이므로 [[sentences-about-size|크기를 말하는 문장]]의 (8)에 의해 $A_{\ge 2k}$가 그 모형에서 참이고, $\mathrm{Ext}_{k,k}$는 $T_{\mathrm{rg}}$의 원소이다. 따라서 $T_{\mathrm{rg}} \models A$이다.

마지막 문장은 $\neg A$에 앞의 것을 쓴 것이다.

**(3)** (i) $\mathfrak{M}$이 $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{1,0}, \mathrm{Ext}_{2,0}\}$의 모형이고 $u$, $v$가 정의역의 원소라 하자. $U = \{u, v\}$는 원소를 $1$개나 $2$개 가지므로 그래프의 확장 공리의 (1)에 의해 $(U, \emptyset)$에 맞는 꼭짓점 $w$가 있고, $w$는 $u$, $v$와 모두 인접한다. $u$, $w$, $v$에 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (4)의 (ii)를 쓰면 $\mathfrak{M} \models \delta_2[u, v]$이다. $u$, $v$가 임의이므로 문장이 참이고, $\mathfrak{G}_{\mathrm{Ra}}$는 $T_{\mathrm{rg}}$의 모형이다.

(ii) $G$의 꼭짓점을 겹치지 않게 늘어놓아 $v_1, \dots, v_k$라 하자. $1 \le i < j \le k$인 쌍 $(i, j)$마다 $v_i$와 $v_j$가 인접하면 $C_{i,j}$를 $x_i \mathrel{\tilde{R}} x_j$로, 아니면 $\neg\, x_i \mathrel{\tilde{R}} x_j$로 두고, $C$를 $\mathrm{Dis}_k$와 이 $C_{i,j}$들의 유한 연언, $A = \exists x_1 \cdots \exists x_k C$라 하자. [[sentences-about-size|크기를 말하는 문장]]의 (2), (3)에 의해 $\mathfrak{M} \models A$인 것은 정확히, $\mathfrak{M}$의 정의역의 서로 다른 원소 $b_1, \dots, b_k$로서 $i < j$인 모든 $i$, $j$에서 "$b_i$와 $b_j$가 인접하는 것은 정확히 $v_i$와 $v_j$가 인접할 때"인 것이 있을 때이다. $\mathfrak{M} \models T_{\mathrm{gr}}$이면 인접은 대칭적이고 어느 원소도 자신과 인접하지 않으므로, 이것은 $v_i$에 $b_i$를 대응시키는 함수가 $G$를 구조로 본 것에서 부분구조 $\mathfrak{M}[\{b_1, \dots, b_k\}]$로의 동형사상이라는 것이다. 거꾸로 그런 부분구조로의 동형사상이 있으면 $v_i$의 상을 $b_i$로 둔다. 라도 그래프의 유일성과 균질성의 (5)에 의해 $\mathfrak{G}_{\mathrm{Ra}}$에는 $G$를 구조로 본 것과 동형인 부분구조가 있다. 따라서 진술의 조건을 만족하는 문장은 어느 것이나 $\mathfrak{G}_{\mathrm{Ra}}$에서 참이다.
:::

## 예시와 반례

:::example[확장 공리 하나로 답이 정해지는 문장]
"어떤 꼭짓점은 다른 모든 꼭짓점과 인접한다"는 라도 그래프에서 거짓입니다. $\mathrm{Ext}_{0,1}$은 모든 꼭짓점 $w$에 대하여 $w$와 다르면서 $w$와 인접하지 않은 꼭짓점이 있다는 문장이므로, $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{0,1}\}$이 이 문장의 부정을 귀결합니다. (2)의 (다)에서 $S = \{(0, 1)\}$로 충분한 경우입니다.
:::

:::example[삼각형이 있다는 문장]
$G$를 서로 다른 두 꼭짓점이 모두 인접하는, 꼭짓점이 세 개인 그래프로 두면 (3)의 (ii)의 문장은 "서로 인접한 꼭짓점 세 개가 있다"입니다. 라도 그래프에서 $0$, $1$, $3$이 그런 세 꼭짓점입니다. $1 = 2^0$이고 $3 = 2^0 + 2^1$이기 때문입니다. $\mathrm{Ext}_{0,0}$, $\mathrm{Ext}_{1,0}$, $\mathrm{Ext}_{2,0}$을 차례로 쓰면 꼭짓점을 하나씩 더해 갈 수 있으므로, $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{1,0}, \mathrm{Ext}_{2,0}\}$이 이 문장을 귀결합니다.
:::

:::counterexample[라도 그래프 두 개를 나란히 놓기]
꼭짓점이 겹치지 않는 라도 그래프 두 벌을 두고 두 벌 사이에는 변을 넣지 않은 가산 그래프를 생각합시다. $u$와 $v$를 서로 다른 벌에서 잡으면 둘 모두와 인접한 꼭짓점이 없습니다. 그래서 $\mathrm{Ext}_{2,0}$과 $\forall x_1 \forall x_2\, \delta_2$가 모두 거짓이고, 이 그래프는 라도 그래프와 초등 동치가 아닙니다. 어느 꼭짓점에나 이웃이 무한히 많다는 것만으로는 라도 그래프의 이론이 정해지지 않습니다.
:::

:::counterexample[유한한 그래프에서만 참인 문장]
$\neg A_{\ge 4}$는 "꼭짓점이 세 개 이하이다"라는 문장입니다. 유한한 그래프 가운데에는 이것이 참인 것이 있지만 라도 그래프에서는 거짓입니다. $T_{\mathrm{gr}}$만으로는 이 문장도 부정도 귀결되지 않고, 확장 공리를 더하면 부정이 귀결됩니다.
:::

## 확인 질문

:::check["모든 꼭짓점은 적어도 두 꼭짓점과 인접한다"는 라도 그래프에서 참인가?]
참입니다. 꼭짓점 $u$에 $\mathrm{Ext}_{1,0}$을 쓰면 $u$와 인접한 $w$가 있습니다. $U = \{u\}$, $W = \{w\}$에 $\mathrm{Ext}_{1,1}$을 쓰면 $u$와 인접하고 $w$와 다른 꼭짓점 $w'$이 있습니다. 따라서 $S = \{(1, 0), (1, 1)\}$로 (2)의 (다)가 성립합니다.
:::

:::check[정의역이 비가산인 $T_{\mathrm{rg}}$의 모형에서 참인 $L_{\mathrm{gr}}$-문장은 라도 그래프에서도 참인가?]
참입니다. (1)에 의해 $T_{\mathrm{rg}}$의 모형은 정의역의 크기와 관계없이 모두 서로 초등 동치입니다. 두 모형이 동형이라는 뜻은 아닙니다. 정의역 사이에 전단사가 없으면 동형일 수 없지만 같은 문장이 참입니다.
:::

:::check[(2)의 (라)에서 $A_{\ge 2k}$를 빼면 어떤 문제가 생기는가?]
꼭짓점이 $2k$개보다 적은 그래프에서는 크기가 $k$인 서로소인 두 집합이 없으므로 $\mathrm{Ext}_{k,k}$가 저절로 참입니다. 예컨대 꼭짓점이 하나인 그래프는 $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{k,k}\}$의 모형이지만, 라도 그래프에서 참인 문장 "인접한 두 꼭짓점이 있다"는 거기서 거짓입니다. 그래서 이 문장은 $T_{\mathrm{gr}}$와 $\mathrm{Ext}_{k,k}$만으로는 귀결되지 않습니다.
:::
