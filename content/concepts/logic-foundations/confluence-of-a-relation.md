---
title: 합류하는 관계
title_en: Confluent Relation
aliases: [관계의 합류, 다이아몬드 성질, 국소 합류, 처치–로서 성질, 관계의 정규형, 강한 교환, confluence, diamond property, local confluence, Church–Rosser property, commuting relations, reflexive transitive closure]
kind: definition
field: logic-foundations
msc: ["68Q42", "03B40"]
level: undergrad
summary: 한 원소에서 여러 걸음으로 갈라져 나간 두 원소가 언제나 다시 한 원소에서 만나는 관계를 합류하는 관계라 한다. 한 걸음에 만나는 다이아몬드 성질에서 합류가 나온다는 것, 합류하면 앞뒤로 이어진 두 원소가 공통으로 가는 원소를 갖고 정규형이 많아야 하나라는 것, 합류하는 두 관계의 합집합이 합류할 조건을 보인다.
requires: [relation, properties-of-relations, equivalence-relation, function, set-operations, mathematical-induction]
sources:
  - ref: selinger-lambda-calculus
    loc: "4.3절 Preliminary remarks on the proof of the Church-Rosser Theorem, 성질 (a), (b), (c), p.30, Figure 2, 3, p.31; 4.2절, Corollary 4.1–4.4, p.28–29"
    checked: original
    note: "출처의 (a)가 합류, (b)가 국소 합류, (c)가 다이아몬드 성질이다. (c)에서 (a)가 나온다는 것은 Figure 3 의 그림으로 보이고 자세한 증명은 연습문제 13(p.37)으로 둔다. Corollary 4.1–4.4 는 베타 축약과 베타–에타 축약에 대한 것이고, 이 항목의 (9), (10)은 같은 논증을 합류하는 아무 관계에 대해 적은 것이다. 출처의 Figure 2 는 국소 합류하지만 합류하지 않는 무한한 관계이다."
  - ref: open-logic-project-text
    loc: "Definition and Properties 절, 첫 Definition 과 Theorem thm:str, content/lambda-calculus/church-rosser/definitions-and-properties.tex:16–20, 51–83"
    checked: original
    note: "출처는 이 항목의 다이아몬드 성질을 Church–Rosser property 라 부르고, 그 성질이 추이적 닫힘으로 옮겨 간다는 것을 격자 모양으로 항을 채워 증명한다. (6)은 같은 격자를 귀납법 두 번으로 채운 것이다."
  - ref: cslib-lean
    loc: "Cslib/Foundations/Relation/Defs.lean:58–97, Diamond, Confluent, Commute, LocallyConfluent, StronglyCommute; Cslib/Foundations/Relation/Confluence.lean:98, SemiCommute.to_commute, 154, confluent_iff_churchRosser, 169, Diamond.to_confluent, 180, ChurchRosser.normal_eqvGen_reflTransGen, 186, ChurchRosser.normal_eq, 280, StronglyCommute.to_commute, 308, Commute.join_confluent"
    checked: original
    note: "합류, 다이아몬드 성질, 국소 합류, 두 관계의 교환의 정의가 같다. (11)의 조건은 출처의 StronglyCommute 이고 결론은 StronglyCommute.to_commute 이다. (6)의 둘째 문장, (9), (10), (12)는 차례로 Diamond.to_confluent, confluent_iff_churchRosser, ChurchRosser 의 두 정리, Commute.join_confluent 에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$A$가 집합이고 $\to$가 $A$ 위의 [[relation|관계]]라 하자. $a \to b$이면 $a$에서 $b$로 **한 걸음에 간다**고 한다. $m$, $n$은 $0$ 이상인 정수이다.

**여러 걸음.** $a \to^n b$는 $a_0 = a$, $a_n = b$이고 $1 \le i \le n$인 모든 $i$에서 $a_{i-1} \to a_i$인 $A$의 원소의 열 $a_0, a_1, \dots, a_n$이 있다는 것이다. 이 열을 $a$에서 $b$로 가는 길이 $n$인 **$\to$의 열**이라 한다. 어떤 $n \ge 0$에서 $a \to^n b$이면 $a \twoheadrightarrow b$로 쓴다. $a = b$이거나 $a \to b$이면 $a \to^{\le 1} b$로 쓴다.

**앞뒤로 이은 관계.** $a \leftrightarrow^* b$는 어떤 $n \ge 0$에 대하여 $a_0 = a$, $a_n = b$이고 $1 \le i \le n$인 모든 $i$에서 $a_{i-1} \to a_i$이거나 $a_i \to a_{i-1}$인 $A$의 원소의 열 $a_0, \dots, a_n$이 있다는 것이다.

**정규형.** $a \to b$인 $b \in A$가 없는 원소 $a$를 $\to$에 대한 **정규형**(normal form)이라 한다. $a \twoheadrightarrow b$이고 $b$가 정규형이면 $a$가 **정규형 $b$를 갖는다**고 한다.

**합류.** 다음 세 성질을 정한다.
- $a \twoheadrightarrow b$이고 $a \twoheadrightarrow c$일 때마다 $b \twoheadrightarrow d$이고 $c \twoheadrightarrow d$인 $d \in A$가 있으면 $\to$가 **합류한다**(confluent)고 한다.
- $a \to b$이고 $a \to c$일 때마다 $b \to d$이고 $c \to d$인 $d \in A$가 있으면 $\to$가 **다이아몬드 성질**(diamond property)을 갖는다고 한다.
- $a \to b$이고 $a \to c$일 때마다 $b \twoheadrightarrow d$이고 $c \twoheadrightarrow d$인 $d \in A$가 있으면 $\to$가 **국소 합류한다**(locally confluent)고 한다.

**교환.** $\to_1$과 $\to_2$가 $A$ 위의 관계이고 $\twoheadrightarrow_1$, $\twoheadrightarrow_2$가 각각의 여러 걸음이라 하자. $a \twoheadrightarrow_1 b$이고 $a \twoheadrightarrow_2 c$일 때마다 $b \twoheadrightarrow_2 d$이고 $c \twoheadrightarrow_1 d$인 $d \in A$가 있으면 $\to_1$과 $\to_2$가 **교환한다**(commute)고 한다.

다음이 성립한다. $a$, $b$, $c$, $d$는 $A$의 원소이다.

1. (열의 이음) $a \to^0 b$인 것은 정확히 $a = b$일 때이고, $a \to^1 b$인 것은 정확히 $a \to b$일 때이다. $a \to^{m+n} c$인 것은 정확히 $a \to^m b$이고 $b \to^n c$인 $b$가 있을 때이다.
2. (가장 작은 반사적·추이적 관계) $\twoheadrightarrow$는 [[properties-of-relations|반사적이고 추이적]]이며 $a \to b$이면 $a \twoheadrightarrow b$이다. $S$가 $A$ 위의 반사적이고 추이적인 관계이고 $\to$를 포함하면 $S$는 $\twoheadrightarrow$를 포함한다.
3. (가장 작은 동치관계) $\leftrightarrow^*$는 [[equivalence-relation|동치관계]]이고 $a \twoheadrightarrow b$이면 $a \leftrightarrow^* b$이다. $E$가 $A$ 위의 동치관계이고 $\to$를 포함하면 $E$는 $\leftrightarrow^*$를 포함한다.
4. (정규형에서는 멈춘다) $a$가 정규형이고 $a \twoheadrightarrow b$이면 $b = a$이다.
5. (옮기기) $\to'$이 집합 $B$ 위의 관계이고 $\twoheadrightarrow'$, $\leftrightarrow'^*$이 $\to'$으로 정한 것이며 $f$가 $A$에서 $B$로의 [[function|함수]]라 하자. $a \to b$일 때마다 $f(a) \twoheadrightarrow' f(b)$이면, $a \twoheadrightarrow b$일 때마다 $f(a) \twoheadrightarrow' f(b)$이고 $a \leftrightarrow^* b$일 때마다 $f(a) \leftrightarrow'^* f(b)$이다. $a \to b$일 때마다 $f(a) \to' f(b)$이면, $a \to^n b$일 때마다 $f(a) \to'^n f(b)$이다.
6. (다이아몬드이면 합류) $\to$가 다이아몬드 성질을 가지면, $a \to^m b$이고 $a \to^n c$일 때마다 $b \to^n d$이고 $c \to^m d$인 $d$가 있다. 특히 $\to$는 합류한다.
7. (사이에 낀 관계) $\triangleright$가 $A$ 위의 관계이고, $a \to b$이면 $a \triangleright b$이고, $a \triangleright b$이면 $a \twoheadrightarrow b$라 하자. 그러면 $\triangleright$의 여러 걸음은 $\twoheadrightarrow$와 같은 관계이다. 따라서 $\triangleright$가 합류하면 $\to$도 합류하고, $\triangleright$가 다이아몬드 성질을 가지면 $\to$는 합류한다.
8. (한 걸음 이하로 만나면 합류) $a \to b$이고 $a \to c$일 때마다 $b \to^{\le 1} d$이고 $c \to^{\le 1} d$인 $d$가 있으면 $\to$는 합류한다.
9. (합류와 앞뒤로 이은 관계) $\to$가 합류한다고 하자. $a \leftrightarrow^* b$인 것은 정확히 $a \twoheadrightarrow d$이고 $b \twoheadrightarrow d$인 $d$가 있을 때이다.
10. (정규형은 많아야 하나) $\to$가 합류한다고 하자. $a \leftrightarrow^* b$이고 $b$가 정규형이면 $a \twoheadrightarrow b$이다. $a \leftrightarrow^* b$이고 $a$와 $b$가 모두 정규형이면 $a = b$이다. 특히 $a$가 갖는 정규형은 많아야 하나이고, $a \leftrightarrow^* b$이면 $a$가 갖는 정규형과 $b$가 갖는 정규형은 같다.
11. (교환의 조건) $a \to_1 b$이고 $a \to_2 c$일 때마다 $b \to_2^{\le 1} d$이고 $c \twoheadrightarrow_1 d$인 $d$가 있으면 $\to_1$과 $\to_2$는 교환한다.
12. (합집합) $\to_1$과 $\to_2$가 각각 합류하고 서로 교환하면 합집합 $\to_1 \cup \to_2$는 합류한다.
:::

:::english
Let $A$ be a set and $\to$ a relation on $A$. If $a \to b$, we say that $a$ **goes to** $b$ **in one step**. $m$, $n$ are integers $\ge 0$.

**Several steps.** $a \to^n b$ means that there is a sequence $a_0, a_1, \dots, a_n$ of elements of $A$ with $a_0 = a$, $a_n = b$ and $a_{i-1} \to a_i$ for all $i$ with $1 \le i \le n$. Such a sequence is called a **$\to$-sequence** of length $n$ from $a$ to $b$. If $a \to^n b$ for some $n \ge 0$, we write $a \twoheadrightarrow b$. If $a = b$ or $a \to b$, we write $a \to^{\le 1} b$.

**Steps in both directions.** $a \leftrightarrow^* b$ means that for some $n \ge 0$ there is a sequence $a_0, \dots, a_n$ of elements of $A$ with $a_0 = a$, $a_n = b$ such that for all $i$ with $1 \le i \le n$ we have $a_{i-1} \to a_i$ or $a_i \to a_{i-1}$.

**Normal forms.** An element $a$ for which there is no $b \in A$ with $a \to b$ is called a **normal form** for $\to$. If $a \twoheadrightarrow b$ and $b$ is a normal form, we say that $a$ **has the normal form** $b$.

**Confluence.** We define three properties.
- $\to$ is **confluent** if, whenever $a \twoheadrightarrow b$ and $a \twoheadrightarrow c$, there is $d \in A$ with $b \twoheadrightarrow d$ and $c \twoheadrightarrow d$.
- $\to$ has the **diamond property** if, whenever $a \to b$ and $a \to c$, there is $d \in A$ with $b \to d$ and $c \to d$.
- $\to$ is **locally confluent** if, whenever $a \to b$ and $a \to c$, there is $d \in A$ with $b \twoheadrightarrow d$ and $c \twoheadrightarrow d$.

**Commutation.** Let $\to_1$ and $\to_2$ be relations on $A$, with several-step relations $\twoheadrightarrow_1$ and $\twoheadrightarrow_2$. If, whenever $a \twoheadrightarrow_1 b$ and $a \twoheadrightarrow_2 c$, there is $d \in A$ with $b \twoheadrightarrow_2 d$ and $c \twoheadrightarrow_1 d$, then $\to_1$ and $\to_2$ are said to **commute**.

The following hold, where $a$, $b$, $c$, $d$ are elements of $A$.

1. (Joining sequences) $a \to^0 b$ exactly when $a = b$, and $a \to^1 b$ exactly when $a \to b$. $a \to^{m+n} c$ exactly when there is $b$ with $a \to^m b$ and $b \to^n c$.
2. (Smallest reflexive and transitive relation) $\twoheadrightarrow$ is reflexive and transitive, and $a \to b$ implies $a \twoheadrightarrow b$. If $S$ is a reflexive and transitive relation on $A$ containing $\to$, then $S$ contains $\twoheadrightarrow$.
3. (Smallest equivalence relation) $\leftrightarrow^*$ is an equivalence relation, and $a \twoheadrightarrow b$ implies $a \leftrightarrow^* b$. If $E$ is an equivalence relation on $A$ containing $\to$, then $E$ contains $\leftrightarrow^*$.
4. (A normal form stays) If $a$ is a normal form and $a \twoheadrightarrow b$, then $b = a$.
5. (Transport) Let $\to'$ be a relation on a set $B$, let $\twoheadrightarrow'$ and $\leftrightarrow'^*$ be defined from $\to'$, and let $f$ be a function from $A$ to $B$. If $f(a) \twoheadrightarrow' f(b)$ whenever $a \to b$, then $f(a) \twoheadrightarrow' f(b)$ whenever $a \twoheadrightarrow b$, and $f(a) \leftrightarrow'^* f(b)$ whenever $a \leftrightarrow^* b$. If $f(a) \to' f(b)$ whenever $a \to b$, then $f(a) \to'^n f(b)$ whenever $a \to^n b$.
6. (Diamond implies confluent) If $\to$ has the diamond property, then whenever $a \to^m b$ and $a \to^n c$ there is $d$ with $b \to^n d$ and $c \to^m d$. In particular $\to$ is confluent.
7. (A relation in between) Let $\triangleright$ be a relation on $A$ such that $a \to b$ implies $a \triangleright b$, and $a \triangleright b$ implies $a \twoheadrightarrow b$. Then the several-step relation of $\triangleright$ is the same relation as $\twoheadrightarrow$. Hence if $\triangleright$ is confluent, so is $\to$, and if $\triangleright$ has the diamond property, then $\to$ is confluent.
8. (Meeting in at most one step) If, whenever $a \to b$ and $a \to c$, there is $d$ with $b \to^{\le 1} d$ and $c \to^{\le 1} d$, then $\to$ is confluent.
9. (Confluence and steps in both directions) Let $\to$ be confluent. Then $a \leftrightarrow^* b$ exactly when there is $d$ with $a \twoheadrightarrow d$ and $b \twoheadrightarrow d$.
10. (At most one normal form) Let $\to$ be confluent. If $a \leftrightarrow^* b$ and $b$ is a normal form, then $a \twoheadrightarrow b$. If $a \leftrightarrow^* b$ and both $a$ and $b$ are normal forms, then $a = b$. In particular $a$ has at most one normal form, and if $a \leftrightarrow^* b$, then the normal forms that $a$ has are the same as those that $b$ has.
11. (A condition for commutation) If, whenever $a \to_1 b$ and $a \to_2 c$, there is $d$ with $b \to_2^{\le 1} d$ and $c \twoheadrightarrow_1 d$, then $\to_1$ and $\to_2$ commute.
12. (Union) If $\to_1$ and $\to_2$ are each confluent and commute with each other, then the union $\to_1 \cup \to_2$ is confluent.
:::

## 직관

식을 계산할 때 어느 괄호부터 풀지는 마음대로 고를 수 있습니다. $(1 + 2) \times (3 + 4)$에서 왼쪽을 먼저 더하면 $3 \times (3 + 4)$이고 오른쪽을 먼저 더하면 $(1 + 2) \times 7$입니다. 두 식은 다르지만 한 걸음씩 더 가면 $3 \times 7$에서 만납니다. 갈라져도 다시 만난다는 이 성질이 합류입니다. 합류하면 계산의 순서가 결과를 바꾸지 않습니다. 더 갈 곳이 없는 원소, 곧 정규형이 결과이고, (10)이 그 결과가 많아야 하나라고 말합니다.

합류를 바로 확인하기는 어렵습니다. 갈라진 두 길의 길이에 제한이 없기 때문입니다. 다이아몬드 성질은 한 걸음씩 갈라진 경우만 보면 되고, 만날 때도 한 걸음씩만 갑니다. 그래서 작은 마름모를 바둑판처럼 이어 붙여 큰 마름모를 채울 수 있습니다. (6)의 $m$과 $n$이 바둑판의 가로와 세로입니다.

그런데 한 걸음씩 갈라진 뒤 여러 걸음을 가서 만난다면 바둑판이 채워지지 않습니다. 칸 하나를 채우려고 새 갈림길이 여러 개 생길 수 있어서입니다. 국소 합류만으로는 합류가 나오지 않는다는 것을 아래 반례에서 봅니다. (7)은 이럴 때 쓰는 우회로입니다. 여러 걸음을 묶어 한 걸음으로 치는 새 관계를 만들어, 여러 걸음의 관계는 바꾸지 않으면서 다이아몬드 성질을 얻습니다.

(11)과 (12)는 규칙이 두 종류일 때의 것입니다. 종류마다 합류하고 두 종류 사이에서도 갈라진 길이 만나면, 섞어 써도 합류합니다.

## 성질의 증명

:::idea
길이에 대한 귀납법으로 한 줄씩 채웁니다. 먼저 한쪽이 한 걸음인 띠를 채우고, 그 띠를 쌓습니다. 합집합의 경우는 "$\twoheadrightarrow_1$로 간 뒤 $\twoheadrightarrow_2$로 간다"를 한 걸음으로 치면 다이아몬드 성질이 나옵니다.
:::

:::hint
(6)에서 $m = 1$인 경우를 $n$에 대한 귀납법으로 먼저 보이세요. 다이아몬드 성질이 만나는 걸음도 하나로 묶어 주므로 띠의 두께가 늘지 않습니다.
:::

:::hint
(11)에서는 $\to_1$ 쪽을 여러 걸음으로 늘린 띠를 먼저 채웁니다. 아래로 내려가는 $\to_2$의 걸음은 한 걸음이거나 사라지므로 귀납 가정을 다시 쓸 수 있습니다.
:::

:::hint
(12)에서 $a \twoheadrightarrow_1 b_1 \twoheadrightarrow_2 b$와 $a \twoheadrightarrow_1 c_1 \twoheadrightarrow_2 c$가 갈라졌을 때, 사각형 넷을 합류, 교환, 교환, 합류의 순서로 채우세요.
:::

:::proof
귀납법은 [[mathematical-induction|수학적 귀납법]]이고 $n = 0$에서 시작한다.

**(1)** 앞의 두 문장은 정의이다. 길이 $m$인 열의 끝과 길이 $n$인 열의 처음이 같으면 이어서 길이 $m + n$인 열이 되고, 길이 $m + n$인 열 $a_0, \dots, a_{m+n}$은 $b = a_m$에서 둘로 나뉜다.

**(2)** 반사성은 (1)의 $n = 0$, 추이성은 (1)의 셋째 문장이고, $a \to b$이면 $a \to^1 b$이다. $S$가 $\to$를 포함하고 반사적이고 추이적이라 하자. $a \to^n b$이면 $a \mathrel{S} b$라는 것을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 반사성이다. $a \to^{n+1} b$이면 $a \to^n b' \to b$인 $b'$이 있고, 귀납 가정에 의해 $a \mathrel{S} b'$, 가정에 의해 $b' \mathrel{S} b$이므로 추이성에 의해 $a \mathrel{S} b$이다.

**(3)** 길이 $0$인 열이 반사성을 주고, 열을 거꾸로 적으면 대칭성이, 이으면 추이성이 나온다. $\to$의 열은 앞뒤로 이은 열이므로 $a \twoheadrightarrow b$이면 $a \leftrightarrow^* b$이다. $E$가 $\to$를 포함하는 동치관계이면, 앞뒤로 이은 열에서 이웃한 두 원소는 대칭성에 의해 언제나 $E$의 관계에 있다. 길이에 대한 귀납법으로 (2)와 같이 $a \mathrel{E} b$이다.

**(4)** 길이가 $1$ 이상인 열이 있으면 $a \to a_1$인 $a_1$이 있어 $a$가 정규형이 아니다. 따라서 길이는 $0$이고 $b = a$이다.

**(5)** $f(a) \twoheadrightarrow' f(b)$라는 관계는 $A$ 위에서 반사적이고 추이적이며($\twoheadrightarrow'$이 (2)에 의해 그렇기 때문이다) 가정에 의해 $\to$를 포함한다. (2)에 의해 $\twoheadrightarrow$를 포함한다. $f(a) \leftrightarrow'^* f(b)$라는 관계는 동치관계이고 (3)과 가정에 의해 $\to$를 포함하므로 (3)에 의해 $\leftrightarrow^*$를 포함한다. 마지막 문장은 열의 원소마다 $f$를 한 것이다.

**(6)** 먼저 $m = 1$인 경우, 곧 $a \to b$이고 $a \to^n c$이면 $b \to^n d$이고 $c \to d$인 $d$가 있다는 것을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $c = a$이므로 $d = b$이다. $a \to^n c' \to c$라 하자. 귀납 가정에 의해 $b \to^n d'$이고 $c' \to d'$인 $d'$이 있다. $c' \to d'$과 $c' \to c$에 다이아몬드 성질을 써서 $d' \to d$이고 $c \to d$인 $d$를 얻는다. (1)에 의해 $b \to^{n+1} d$이다.

이제 $n$을 고정하고 $m$에 대한 귀납법을 쓴다. $m = 0$이면 $b = a$이므로 $d = c$이다. $a \to^m b' \to b$이고 $a \to^n c$라 하자. 귀납 가정에 의해 $b' \to^n d'$이고 $c \to^m d'$인 $d'$이 있다. $b' \to b$와 $b' \to^n d'$에 앞의 경우를 써서 $b \to^n d$이고 $d' \to d$인 $d$를 얻는다. (1)에 의해 $c \to^{m+1} d$이다. $m$과 $n$이 아무 수여도 되므로 합류한다.

**(7)** $\triangleright$의 여러 걸음을 $\triangleright^*$로 쓰자. $\triangleright^*$는 반사적이고 추이적이며 $\to$를 포함하므로 (2)에 의해 $\twoheadrightarrow$를 포함한다. $\twoheadrightarrow$는 반사적이고 추이적이며 $\triangleright$를 포함하므로 (2)를 $\triangleright$에 쓰면 $\triangleright^*$를 포함한다. 합류의 정의에는 여러 걸음의 관계만 나오므로 $\triangleright$가 합류하는 것과 $\to$가 합류하는 것은 같은 말이다. 다이아몬드 성질을 가지면 (6)에 의해 $\triangleright$가 합류한다.

**(8)** $a \to^{\le 1} b$를 $a \triangleright b$로 쓰면 (7)의 가정이 성립한다. $\triangleright$가 다이아몬드 성질을 갖는 것을 보인다. $a \triangleright b$이고 $a \triangleright c$라 하자. $a = b$이면 $b \triangleright c$이고 $c \triangleright c$이므로 $d = c$이고, $a = c$이면 같은 까닭으로 $d = b$이다. 둘 다 아니면 $a \to b$이고 $a \to c$이므로 가정이 $d$를 준다.

**(9)** $a \twoheadrightarrow d$이고 $b \twoheadrightarrow d$이면 (3)에 의해 $a \leftrightarrow^* d$, $b \leftrightarrow^* d$이고 $a \leftrightarrow^* b$이다. 거꾸로 앞뒤로 이은 열의 길이 $n$에 대한 귀납법을 쓴다. $n = 0$이면 $d = a$이다. 열 $a_0, \dots, a_{n+1}$에서 귀납 가정에 의해 $a_0 \twoheadrightarrow d'$이고 $a_n \twoheadrightarrow d'$인 $d'$이 있다. $a_{n+1} \to a_n$이면 $a_{n+1} \twoheadrightarrow d'$이므로 $d = d'$이다. $a_n \to a_{n+1}$이면 합류에 의해 $d' \twoheadrightarrow d$이고 $a_{n+1} \twoheadrightarrow d$인 $d$가 있고, $a_0 \twoheadrightarrow d' \twoheadrightarrow d$이다.

**(10)** (9)에 의해 $a \twoheadrightarrow d$이고 $b \twoheadrightarrow d$인 $d$가 있다. $b$가 정규형이면 (4)에 의해 $d = b$이므로 $a \twoheadrightarrow b$이다. $a$도 정규형이면 (4)에 의해 $b = a$이다. $a$가 정규형 $b$, $b'$을 가지면 $b \leftrightarrow^* a \leftrightarrow^* b'$이므로 $b = b'$이다. $a \leftrightarrow^* b$이고 $a$가 정규형 $e$를 가지면 $b \leftrightarrow^* e$이므로 앞에서 보인 것에 의해 $b \twoheadrightarrow e$이다. $a$와 $b$를 바꾸어도 같다.

**(11)** 먼저 $a \to_1^n b$이고 $a \to_2 c$이면 $b \to_2^{\le 1} d$이고 $c \twoheadrightarrow_1 d$인 $d$가 있다는 것을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $b = a$이므로 $d = c$이다. $a \to_1 a_1 \to_1^n b$라 하자. 가정에 의해 $a_1 \to_2^{\le 1} d_1$이고 $c \twoheadrightarrow_1 d_1$인 $d_1$이 있다. $a_1 = d_1$이면 $c \twoheadrightarrow_1 a_1 \twoheadrightarrow_1 b$이므로 $d = b$이다. $a_1 \to_2 d_1$이면 $a_1$에 귀납 가정을 써서 $b \to_2^{\le 1} d$이고 $d_1 \twoheadrightarrow_1 d$인 $d$를 얻고, $c \twoheadrightarrow_1 d_1 \twoheadrightarrow_1 d$이다.

이제 $a \twoheadrightarrow_1 b$이고 $a \to_2^n c$라 하고 $n$에 대한 귀납법으로 $b \twoheadrightarrow_2 d$이고 $c \twoheadrightarrow_1 d$인 $d$를 찾는다. $n = 0$이면 $d = b$이다. $a \to_2^n c' \to_2 c$이면 귀납 가정에 의해 $b \twoheadrightarrow_2 d'$이고 $c' \twoheadrightarrow_1 d'$인 $d'$이 있다. $c' \twoheadrightarrow_1 d'$과 $c' \to_2 c$에 앞의 것을 써서 $d' \to_2^{\le 1} d$이고 $c \twoheadrightarrow_1 d$인 $d$를 얻는다. $b \twoheadrightarrow_2 d' \twoheadrightarrow_2 d$이다.

**(12)** $\to$를 $\to_1$과 $\to_2$의 [[set-operations|합집합]]이라 하고, $a \twoheadrightarrow_1 e$이고 $e \twoheadrightarrow_2 b$인 $e$가 있다는 것을 $a \triangleright b$로 쓴다. $a \to b$이면 $a \to_1 b \twoheadrightarrow_2 b$이거나 $a \twoheadrightarrow_1 a \to_2 b$이므로 $a \triangleright b$이다. $\twoheadrightarrow$는 $\to_1$과 $\to_2$를 포함하는 반사적이고 추이적인 관계이므로 (2)에 의해 $\twoheadrightarrow_1$과 $\twoheadrightarrow_2$를 포함하고, $a \triangleright b$이면 $a \twoheadrightarrow b$이다. (7)에 의해 $\triangleright$가 다이아몬드 성질을 갖는 것만 보이면 된다.

$a \twoheadrightarrow_1 b_1 \twoheadrightarrow_2 b$이고 $a \twoheadrightarrow_1 c_1 \twoheadrightarrow_2 c$라 하자.
- $\to_1$의 합류에 의해 $b_1 \twoheadrightarrow_1 e$이고 $c_1 \twoheadrightarrow_1 e$인 $e$가 있다.
- $b_1$에서 교환을 쓰면 $e \twoheadrightarrow_2 p$이고 $b \twoheadrightarrow_1 p$인 $p$가 있다.
- $c_1$에서 교환을 쓰면 $e \twoheadrightarrow_2 q$이고 $c \twoheadrightarrow_1 q$인 $q$가 있다.
- $\to_2$의 합류에 의해 $p \twoheadrightarrow_2 d$이고 $q \twoheadrightarrow_2 d$인 $d$가 있다.

$b \twoheadrightarrow_1 p \twoheadrightarrow_2 d$이고 $c \twoheadrightarrow_1 q \twoheadrightarrow_2 d$이므로 $b \triangleright d$이고 $c \triangleright d$이다.
:::

## 예시와 반례

:::example[합류하지만 다이아몬드 성질은 없는 관계]
$A = \{1, 2, 3\}$이고 $1 \to 2$, $2 \to 3$, $1 \to 3$이 걸음의 전부라고 합시다. $1$에서 $2$와 $3$으로 갈라지는데 $3$은 정규형이어서 $3 \to d$인 $d$가 없습니다. 그래서 다이아몬드 성질은 없습니다. 하지만 $2 \to 3$이므로 (8)의 조건이 성립하고 합류합니다. 세 원소의 정규형은 모두 $3$입니다.
:::

:::example[수를 줄여 가는 관계]
$A$가 $0$ 이상인 정수 전체의 집합이고 $a \to b$가 "$b = a - 2$이거나 $b = a - 3$이다"라고 합시다. $3$에서 $1$과 $0$으로 갈라지고 둘 다 정규형이므로 이 관계는 합류하지 않습니다. $b = a - 2$만 걸음으로 하면 한 원소에서 나가는 걸음이 많아야 하나이므로 (8)의 조건이 성립하고 합류합니다. 이때 정규형은 $0$과 $1$이고, 짝수는 정규형 $0$을, 홀수는 정규형 $1$을 갖습니다.
:::

:::counterexample[국소 합류하지만 합류하지 않는 관계]
$A = \{1, 2, 3, 4\}$이고 걸음이 $2 \to 1$, $2 \to 3$, $3 \to 2$, $3 \to 4$ 넷이라고 합시다. $2$에서 $1$과 $3$으로 갈라지면 $3 \to 2 \to 1$이므로 $1$에서 만납니다. $3$에서 $2$와 $4$로 갈라지면 $2 \to 3 \to 4$이므로 $4$에서 만납니다. 따라서 국소 합류합니다. 그러나 $2 \to 1$이고 $2 \to 3 \to 4$인데 $1$과 $4$는 서로 다른 정규형이므로 합류하지 않습니다. 만나려고 되돌아가는 길이 다시 갈림길을 지나는 것이 문제입니다.
:::

:::counterexample[각각 합류하지만 합집합이 합류하지 않는 두 관계]
$A = \{1, 2, 3\}$이고 $\to_1$의 걸음은 $1 \to_1 2$뿐, $\to_2$의 걸음은 $1 \to_2 3$뿐이라고 합시다. 둘은 각각 합류하지만 합집합에서는 $1$이 서로 다른 정규형 $2$와 $3$을 갖습니다. 두 관계가 교환하지 않아서 (12)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[걸음이 하나도 없는 관계는 합류하는가?]
합류합니다. $a \twoheadrightarrow b$는 $a = b$와 같으므로 $b = c = a$이고 $d = a$로 두면 됩니다. 모든 원소가 정규형이고 $\leftrightarrow^*$는 같음입니다.
:::

:::check[합류하는 관계에서는 모든 원소가 정규형을 갖는가?]
그렇지 않을 수 있습니다. $A$가 정수 전체의 집합이고 걸음이 $a \to a + 1$이면 나가는 걸음이 늘 하나라서 (8)에 의해 합류하지만 정규형이 하나도 없습니다. (10)은 정규형이 많아야 하나라고만 말합니다.
:::

:::check[$a \to a$인 걸음이 있는 원소 $a$는 정규형인가?]
아닙니다. 정규형은 나가는 걸음이 하나도 없는 원소입니다. 걸음을 해도 자기 자신으로 돌아온다는 것과 걸음이 없다는 것은 다릅니다.
:::
