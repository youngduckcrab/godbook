---
title: 뉴먼 보조정리
title_en: Newman's Lemma
aliases: [끝나는 관계의 합류, 뉴먼의 보조정리, Newman's lemma]
kind: theorem
field: logic-foundations
msc: ["68Q42", "03B40"]
level: undergrad
summary: 끝나는 관계가 합류하는 것은 정확히 국소 합류할 때이다. 한 걸음씩 갈라진 것이 다시 만나는지만 확인하면 여러 걸음 갈라진 것도 다시 만난다. 이때 모든 원소는 정규형을 정확히 하나 갖고, 앞뒤로 이어지는지는 정규형을 견주어 알 수 있다. 끝나지 않는 관계에서는 거짓이다.
requires: [confluence-of-a-relation, strongly-normalizing-term, relation, string-of-symbols]
proof: full
sources:
  - ref: cslib-lean
    loc: "Cslib/Foundations/Relation/Confluence.lean:248–265; 같은 파일:215–217, 235–237, 241–243; Cslib/Foundations/Relation/Defs.lean:118–120"
    checked: original
    note: "terminating_toConfluent 가 (2)의 한 방향이고, Confluent.to_locallyConfluent 가 거꾸로 방향이다. 215–217행과 235–237행은 합류와 정규형이 하나라는 것을 잇는 진술로 (3)의 첫 문장에 해당한다. 출처는 교환하는 두 관계에 대한 진술을 먼저 증명하고 두 관계를 같게 두며, 정초 관계에 대한 귀납법을 쓴다. 이 항목은 축약 높이에 대한 귀납법을 쓰고, 한 원소에 대한 진술 (1)을 먼저 증명한다. 출처의 끝난다는 정의는 걸음을 거꾸로 본 관계가 정초라는 것이다."
  - ref: open-logic-project-text
    loc: "Normalization 절, Newman's Lemma, content/proof-theory/propositions-as-types/normalization.tex:224–251; 같은 절의 합류와 정규형에 관한 문단, 같은 파일:180–195"
    checked: original
    note: "출처는 서로 다른 두 정규형을 갖는 항에서 그런 항으로 끝없이 갈 수 있다는 모순으로 증명한다. 이 항목의 증명은 직접 만나는 원소를 만든다."
  - ref: selinger-lambda-calculus
    loc: "4.3절 Preliminary remarks on the proof of the Church-Rosser Theorem, Figure 2, p.30–31"
    checked: original
    note: "출처는 한 걸음씩 갈라진 두 항이 다시 만난다는 성질 (b)가 합류 (a)를 주지 않는다고 적고, 끝없이 내려가는 그림으로 그런 관계를 보인다. '끝나지 않으면 국소 합류해도 합류하지 않을 수 있다'와 같은 사실이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$A$가 집합이고 $\to$가 $A$ 위의 [[relation|관계]]라 하자. $\twoheadrightarrow$, $\leftrightarrow^*$, 정규형, 합류, 국소 합류는 [[confluence-of-a-relation|합류하는 관계]]의 것이고, "강정규화한다"와 "끝난다"는 [[strongly-normalizing-term|강정규화하는 항]]의 것이다. $a$, $b$, $c$, $d$는 $A$의 원소이다.

1. (한 원소에서) $\to$가 국소 합류하고 $a$가 강정규화한다고 하자. $a \twoheadrightarrow b$이고 $a \twoheadrightarrow c$이면 $b \twoheadrightarrow d$이고 $c \twoheadrightarrow d$인 $d$가 있다. 따라서 $a$는 정규형을 정확히 하나 갖는다.
2. (뉴먼 보조정리) $\to$가 끝난다고 하자. $\to$가 합류하는 것은 정확히 $\to$가 국소 합류할 때이다.
3. (정규형으로 견주기) $\to$가 끝나고 국소 합류하면 모든 $a$는 정규형을 정확히 하나 갖는다. 그것을 $\nu(a)$로 쓰면, $a \leftrightarrow^* b$인 것은 정확히 $\nu(a) = \nu(b)$일 때이다.
:::

:::english
Let $A$ be a set and $\to$ a relation on $A$. $\twoheadrightarrow$, $\leftrightarrow^*$, normal forms, confluence and local confluence are as in "confluent relation", and "strongly normalizing" and "terminating" are as in "strongly normalizing term". $a$, $b$, $c$, $d$ are elements of $A$.

1. (At one element) Suppose that $\to$ is locally confluent and $a$ is strongly normalizing. If $a \twoheadrightarrow b$ and $a \twoheadrightarrow c$, then there is $d$ with $b \twoheadrightarrow d$ and $c \twoheadrightarrow d$. Hence $a$ has exactly one normal form.
2. (**Newman's lemma**) Suppose that $\to$ is terminating. Then $\to$ is confluent exactly when it is locally confluent.
3. (Comparing normal forms) If $\to$ is terminating and locally confluent, then every $a$ has exactly one normal form. Writing it as $\nu(a)$, we have $a \leftrightarrow^* b$ exactly when $\nu(a) = \nu(b)$.
:::

## 직관

두 사람이 한 갈림길에서 헤어졌다고 합시다. 한 걸음씩 떨어졌을 때마다 다시 만나는 길이 있다는 것을 알면, 멀리 떨어진 두 사람도 다시 만날 수 있을까요? 만나는 길이 얼마나 긴지 모르므로 바로 답할 수 없습니다. 작은 갈라짐을 메우다 보면 새로운 갈라짐이 생기고, 그것을 메우는 일이 끝나지 않을 수도 있습니다.

모든 길이 내리막이고 바닥이 있으면 이 걱정이 사라집니다. 메우는 일을 할 때마다 더 낮은 자리에서 시작하는 갈라짐으로 옮겨 가기 때문입니다. 높이가 낮은 자리의 갈라짐은 이미 메웠다고 가정하는 귀납법이 여기서 힘을 냅니다.

쓸모는 확인할 것이 줄어든다는 데 있습니다. 합류를 정의대로 확인하려면 임의로 긴 두 열을 보아야 하지만, 끝나는 관계에서는 한 걸음씩 갈라진 경우만 보면 됩니다. 그러면 두 원소가 앞뒤로 이어지는지도 각각 아무렇게나 끝까지 줄여 보고 결과를 견주어 알 수 있습니다.

베타 축약은 끝나는 관계가 아니므로 이 보조정리로는 처치–로서 정리를 얻을 수 없습니다. $\boldsymbol{\Omega}$처럼 제자리를 도는 항이 있기 때문입니다.

## 증명

:::idea
$a$의 첫걸음 둘을 국소 합류로 만나게 하고, 한 걸음 내려간 두 원소에 귀납 가정을 차례로 씁니다.
:::

:::hint
$a \to b_1 \twoheadrightarrow b$, $a \to c_1 \twoheadrightarrow c$로 나누어 봅니다. $b_1$과 $c_1$은 $a$보다 축약 높이가 낮습니다.
:::

:::hint
먼저 $b_1$에서, 그 결과를 가지고 $c_1$에서 귀납 가정을 씁니다. 순서가 있습니다.
:::

:::proof
합류하는 관계의 진술을 "관계의 (1)"처럼, 강정규화하는 항의 진술을 "강정규화의 (4)"처럼 인용한다.

**(1)** $a \twoheadrightarrow b$이고 $a \twoheadrightarrow c$일 때마다 $b \twoheadrightarrow d$이고 $c \twoheadrightarrow d$인 $d$가 있는 $a$ 전체의 집합을 $T$라 하자. 강정규화의 (4)를 쓴다. $a$가 강정규화하고 $a \to a'$인 모든 $a'$이 $T$의 원소라 하고, $a \twoheadrightarrow b$, $a \twoheadrightarrow c$라 하자.

$a = b$이면 $d = c$로, $a = c$이면 $d = b$로 둔다. $a \ne b$이고 $a \ne c$이면 관계의 (1)에 의해
$$
\begin{gathered}
a \to b_1 \twoheadrightarrow b, \\
a \to c_1 \twoheadrightarrow c
\end{gathered}
$$
인 $b_1$, $c_1$이 있다. 국소 합류하므로 $b_1 \twoheadrightarrow e$이고 $c_1 \twoheadrightarrow e$인 $e$가 있다. $b_1 \in T$이고 $b_1 \twoheadrightarrow b$, $b_1 \twoheadrightarrow e$이므로 $b \twoheadrightarrow g$이고 $e \twoheadrightarrow g$인 $g$가 있다. 관계의 (2)에 의해 $c_1 \twoheadrightarrow e \twoheadrightarrow g$에서 $c_1 \twoheadrightarrow g$이다. $c_1 \in T$이고 $c_1 \twoheadrightarrow c$, $c_1 \twoheadrightarrow g$이므로 $c \twoheadrightarrow d$이고 $g \twoheadrightarrow d$인 $d$가 있다. $b \twoheadrightarrow g \twoheadrightarrow d$이므로 $b \twoheadrightarrow d$이다. 따라서 $a \in T$이다. 강정규화의 (4)에 의해 강정규화하는 원소는 모두 $T$의 원소이다.

강정규화의 (3)에 의해 $a$는 정규형을 갖는다. $b$와 $c$가 $a$의 정규형이면 위의 $d$에 대해 관계의 (4)에 의해 $b = d = c$이다.

**(2)** 합류하면, $a \to b$이고 $a \to c$일 때 $a \twoheadrightarrow b$이고 $a \twoheadrightarrow c$이므로(관계의 (2)) 국소 합류한다. 거꾸로 국소 합류하면 모든 원소가 강정규화하므로 (1)에 의해 합류한다.

**(3)** 첫 문장은 (1)이다. $a \twoheadrightarrow \nu(a)$이므로 관계의 (3)에 의해 $a \leftrightarrow^* \nu(a)$이다. 따라서 $\nu(a) = \nu(b)$이면 $a \leftrightarrow^* \nu(a) = \nu(b) \leftrightarrow^* b$이고 $\leftrightarrow^*$가 동치관계이므로 $a \leftrightarrow^* b$이다. 거꾸로 $a \leftrightarrow^* b$이면 (2)에 의해 $\to$가 합류하므로 관계의 (10)에 의해 $a$가 갖는 정규형과 $b$가 갖는 정규형이 같다.
:::

## 예시와 반례

:::example[이웃한 두 글자를 지우는 규칙]
서로 다른 두 기호 $x$, $y$로 된 [[string-of-symbols|기호열]] 위에서, 이웃한 $xy$나 $yx$를 지우는 것을 한 걸음으로 정합시다. 한 걸음마다 길이가 $2$ 줄어드므로 길이가 $l$인 기호열에서 나가는 열의 길이는 $l/2$ 이하이고, 이 관계는 끝납니다.

국소 합류를 확인합니다. 지우는 두 자리가 겹치지 않으면 남은 쪽을 마저 지워 만납니다. 한 글자가 겹치면 그 부분은 $xyx$나 $yxy$이고, 앞의 둘을 지우든 뒤의 둘을 지우든 가운데 것이 아닌 같은 글자 하나가 남아 결과가 같습니다. 같은 자리를 지우면 결과가 같습니다. 그러므로 (2)에 의해 합류하고, 어떤 순서로 지워도 같은 기호열이 남습니다. $xyyxyyx$는 $y$가 하나 많으므로 언제나 $y$로 끝납니다.
:::

:::counterexample[끝나지 않으면 국소 합류해도 합류하지 않을 수 있다]
$0$ 이상인 정수 전체에 서로 다른 두 원소 $p$, $q$를 더한 집합에서 모든 $n \ge 0$에 대해 $n \to n + 1$, $n$이 짝수이면 $n \to p$, 홀수이면 $n \to q$로 정합시다. $n$이 짝수일 때 갈라진 $n + 1$과 $p$는 $n + 1 \to n + 2 \to p$로 다시 만나고, 홀수일 때도 $n + 1 \to n + 2 \to q$로 만나므로 국소 합류합니다. 그러나 $0 \to p$이고 $0 \to 1 \to q$인데 $p$와 $q$는 서로 다른 정규형이므로 합류하지 않습니다. 이 관계에는 제자리로 돌아오는 길이 없지만 $0 \to 1 \to 2 \to \cdots$이 끝나지 않습니다.
:::

## 확인 질문

:::check[$\to$가 국소 합류하고 $a$는 강정규화하지만 다른 원소 가운데 강정규화하지 않는 것이 있을 때, $a$의 정규형은 하나인가?]
그렇습니다. (1)은 $a$가 강정규화한다는 것만 씁니다. $a$에서 가는 원소는 모두 강정규화하므로 증명이 그 안에서 끝납니다.
:::

:::check[$1 \to 2$, $1 \to 3$만 있는 $\{1, 2, 3\}$ 위의 관계는 끝나는가? 합류하는가?]
끝나지만 합류하지 않습니다. $2$와 $3$은 서로 다른 정규형이어서 국소 합류하지 않습니다. 끝난다는 것만으로는 정규형이 하나라고 할 수 없습니다.
:::
