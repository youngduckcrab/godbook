---
title: 유한성은 1차 문장으로 말할 수 없다
title_en: Finiteness Is Not Expressible in First-Order Logic
aliases: [유한성은 1차 논리로 표현할 수 없다, 크기가 얼마든지 큰 유한 모형, finiteness is not first-order expressible, arbitrarily large finite models]
kind: corollary
field: logic-foundations
msc: ["03C07", "03C13"]
level: undergrad
summary: 언어 L 의 문장의 집합 Γ 가 모든 n 에 대해 원소가 n 개 이상인 모형을 가지면 Γ 는 정의역이 가산 무한인 모형을 갖는다. 그래서 정확히 정의역이 유한인 L-구조에서만 참인 L-문장의 집합은 없고, 정확히 정의역이 무한인 L-구조에서만 참인 L-문장 하나도 없다. 콤팩트성 정리와 크기를 말하는 문장 A_{≥n} 으로 증명한다.
requires: [first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, validity-and-entailment-first-order, compactness-theorem, sentences-about-size, lindenbaum-lemma-propositional, sequence-of-sets, finite-set, number-of-elements-is-unique, subset-of-finite-set, natural-numbers-are-infinite, countably-infinite-set, injective-surjective-bijective]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, 셋째 예, content/first-order-logic/completeness/compactness.tex:169–196; Expressing the Size of Structures 절, A_{≥n} 의 명제, 무한 구조의 명제와 끝 문단, content/first-order-logic/models-theories/size-of-structures.tex:21–37, 56–70; Overspill 절, Theorem overspill 과 Proposition inf-not-fo, content/model-theory/basics/overspill.tex:12–40; Second-order Logic is not Compact 절, Theorem 의 증명, content/second-order-logic/metatheory/compactness.tex:38–62"
    checked: original
    note: "출처 compactness.tex:169–196 의 예는 Δ = {A_{≥n} : n ≥ 1} 로 무한은 문장의 집합으로 표현되지만 유한은 그렇지 않다는 것을 보인다. 유한 구조에서만 참인 Λ 가 있다고 하고 Δ ∪ Λ 의 유한 부분집합 Δ′ ∪ Λ′ 에서 'A_{≥n} ∈ Δ′ 인 가장 큰 n' 을 잡아 원소가 n 개 이상인 유한 모형으로 유한 만족가능을 보인 뒤 콤팩트성으로 모순을 얻는다. 이 항목의 (3)과 같은 길이고, 이 항목은 그 논증을 (1)의 일반 꼴로 먼저 진술한다. 출처의 '가장 큰 n' 은 Δ′ 에 A_{≥n} 이 하나도 없으면 정해지지 않는다. 이 항목은 집합열 Γ ∪ {A_{≥j} : j ≤ k} 와 린덴바움 보조정리 (1)로 그 경우를 함께 다룬다. size-of-structures.tex:56–61 은 구조가 무한인 것이 정확히 {A_{≥1}, A_{≥2}, …} 의 모형일 때라고 진술하고(이 사이트의 크기를 말하는 문장 (8)), 63–70행은 '구조가 무한이라는 것이 참인 순수 논리 문장 하나는 없다', '유한 구조라는 성질과 비가산 구조라는 성질은 문장의 무한집합으로도 표현할 수 없다', '이것은 콤팩트성과 뢰벤하임–스콜렘 정리에서 나온다' 고 적는다. 이 항목의 (4)는 출처의 첫 문장을 아무 언어 L 에 대해 진술한 것이고, (3)은 둘째 문장의 유한 부분이다. 비가산 부분은 아래 방향 뢰벤하임–스콜렘 정리 (3)이다. 반례 '원소가 둘 이하인 구조만 모형으로 갖는 문장'의 ¬A_{≥3} 은 출처 21–37행의 명제의 둘째 문장(¬A_{≥n+1} 이 참인 것은 정확히 정의역의 원소가 많아야 n 개일 때)을 n = 2 에 쓴 것이다. size-of-structures.tex:64–66 은 정의역이 무한인 모형만 갖는, 비논리 기호를 쓴 문장이 있지만 무한 구조가 모두 그 모형은 아니라고 적는다. 예시 '단사이면 전사라는 문장'의 ¬A 가 그런 문장이다. 출처 model-theory/basics/overspill.tex:12–26 의 Theorem overspill 은 '크기가 얼마든지 큰 유한 모형을 갖는 문장의 집합은 무한 모형을 갖는다' 이고 이 항목의 (2)와 같은 내용이다. 출처의 증명은 새 상수 c_0, c_1, … 과 {c_i ≠ c_j : i ≠ j} 를 더하고, 이 항목은 A_{≥n} 을 더한다. 28–40행의 Proposition inf-not-fo 는 '정의역이 무한일 때만 참인 1차 문장은 없다' 이고, 증명은 ¬A 가 정확히 유한 구조에서 참이어서 크기가 얼마든지 큰 유한 모형을 갖지만 무한 모형은 갖지 않는다는 것이다. 이 항목의 (4)와 같은 진술이고, 이 항목은 (3)을 거친다. 출처 second-order-logic/metatheory/compactness.tex:38–62 는 2차 논리에서 {¬Inf, A^{≥1}, A^{≥2}, …} 가 유한 만족가능하지만 만족가능하지 않다고 보이는데, 유한 부분집합마다 가장 큰 k 를 잡아 원소가 k 개인 구조로 유한 만족가능을 보이는 길은 이 항목의 (1)의 유한 만족가능 논증과 같은 발상이다."
  - ref: open-logic-project-text
    loc: "Beyond First-order Logic 장, Second-Order logic 절, 함수에 대한 양화로 무한 구조를 정의하는 문단, content/first-order-logic/beyond/second-order-logic.tex:169–181; Describing Infinite and Enumerable Domains 절, content/second-order-logic/syntax-and-semantics/inf-count.tex:14–42; Hilbert's Hotel 절, content/sets-functions-relations/infinite/hilberts-hotel.tex:25–30, 60–64"
    checked: original
    note: "출처는 함수에 대한 양화를 쓰면 '정의역에서 그 진부분집합으로의 단사가 있다' 는 2차 문장으로 무한 구조의 모임을 정의할 수 있고, 그 부정이 유한 구조의 모임을 정의한다고 적는다. 예시 '단사이면 전사라는 문장'은 같은 단사·전사의 성질을 함수 기호 하나로 1차 문장에 적은 것이다. 출처 inf-count.tex:14–28 은 한 자리 함수 기호 f 로 'f 가 단사이고 전사가 아니다' 를 1차 문장으로 적고, 그 문장이 참이면 정의역이 무한이며 정의역이 무한이면 f 를 그런 함수로 해석해 참으로 만들 수 있다고 적는다. 이 문장은 예시의 ¬A 와 같은 내용이다. 39–42행은 정의역이 무한이라는 것을 순수 1차 문장 하나로는 말할 수 없지만 무한히 많은 문장으로는 말할 수 있고, 정의역이 유한이라는 것은 순수 1차 문장의 집합으로도 말할 수 없다고 적는다. 출처 hilberts-hotel.tex:25–30 의 힐베르트 호텔은 손님마다 번호가 하나 큰 방으로 옮겨 방 1 을 비우고, 60–64행은 데데킨트 무한을 '자기 자신의 진부분집합으로의 단사가 있다' 로 정의한다. 예시에서 정의역 ℤ_{≥0} 위의 f 를 n 에서 n + 1 로 해석한 구조가 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 진술 끝의 증명 없는 주장을 (3)으로 올리고 설명 문장 7건과 출처 겹침 5건을 보완"
updated: 2026-12-16
---

:::statement
언어와 $\mathrm{Sent}_L$은 [[first-order-language|1차 언어]]와 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 크기 문장 $A_{\ge n}$과 $\Gamma_\infty$는 [[sentences-about-size|크기를 말하는 문장]]의 것이다. "원소를 $n$개 갖는다", 유한집합, 무한집합은 [[finite-set]]의 것이고, 원소의 개수 $|D|$는 [[number-of-elements-is-unique]]의 것이며, 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어이고 $\Gamma$는 $\mathrm{Sent}_L$의 부분집합이다.

1. (크기가 얼마든지 큰 모형) 모든 자연수 $n$에 대해, 정의역이 원소를 $n$개 갖는 부분집합을 갖는 $\Gamma$의 모형이 있다고 하자. 그러면 $\Gamma$는 정의역이 가산 무한인 $L$-구조를 모형으로 갖는다.
2. (크기가 얼마든지 큰 유한 모형) 모든 자연수 $n$에 대해, 정의역 $D$가 유한집합이고 $|D| \ge n$인 $\Gamma$의 모형이 있다고 하자. 그러면 $\Gamma$는 정의역이 가산 무한인 $L$-구조를 모형으로 갖는다.
3. (유한은 말할 수 없다) $\Lambda \subseteq \mathrm{Sent}_L$이면, "모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models \Lambda$인 것은 정확히 $\mathfrak{M}$의 정의역이 유한집합일 때"인 $\Lambda$는 없다.
4. (무한은 문장 하나로 말할 수 없다) $L$-문장 $A$이면서 "모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models A$인 것은 정확히 $\mathfrak{M}$의 정의역이 무한집합일 때"인 것은 없다.

크기를 말하는 문장의 (8)에 의해 무한은 문장의 집합 $\Gamma_\infty$로 말할 수 있다. (4)는 그것을 문장 하나로 줄일 수 없다는 것이고, (3)은 그 반대인 유한을 문장의 집합으로도 말할 수 없다는 것이다.
:::

:::english
Let $L$ be a language and $\Gamma \subseteq \mathrm{Sent}_L$.

1. If for every natural number $n$ the set $\Gamma$ has a model whose domain has a subset with $n$ elements, then $\Gamma$ has a model that is an $L$-structure with countably infinite domain.
2. If for every $n$ the set $\Gamma$ has a model with finite domain of size at least $n$, then $\Gamma$ has a model with countably infinite domain.
3. There is no $\Lambda \subseteq \mathrm{Sent}_L$ whose models among $L$-structures are exactly those with finite domain.
4. There is no $L$-sentence true in exactly the $L$-structures with infinite domain.
:::

## 직관

유한 구조를 모두 모형으로 갖는 문장의 집합이 있다고 해 봅시다. 거기에 "원소가 적어도 $n$개 있다"는 문장 $A_{\ge n}$을 모든 $n$에 대해 더해도, 그 유한 부분집합은 $A_{\ge n}$을 유한 개만 가지므로 충분히 큰 유한 구조 하나가 모두 참으로 만듭니다. [[compactness-theorem|콤팩트성 정리 (1차 논리)]]에 의해 전체도 모형을 갖고, 그 모형은 모든 $A_{\ge n}$을 참으로 만드므로 무한합니다. 그래서 유한 구조를 모두 모형으로 갖는 집합은 무한 구조도 모형으로 갖습니다. 이것이 (1)과 (3)입니다.

(4)는 (3)의 뒤집기입니다. 정확히 무한 구조에서 참인 문장 $A$가 있다면 $\neg A$는 정확히 유한 구조에서 참일 텐데, (3)이 그런 것을 막습니다. 문장의 집합 $\Gamma_\infty$는 무한을 말하지만, 그 집합의 유한 부분집합은 "적어도 몇 개"까지만 말합니다.

"유한"이라는 낱말은 1차 논리 밖, 정의역을 두고 하는 말에서는 아무 문제 없이 쓰입니다. 이 항목이 말하는 것은 그 성질을 구조 안의 문장으로 옮길 수 없다는 것입니다.

## 증명

:::idea
(1)은 $\Gamma \cup \Gamma_\infty$가 유한 만족가능함을 보이고 콤팩트성 정리를 쓴다. 유한 부분집합은 집합열 $\Gamma \cup \{A_{\ge j} : j \le k\}$의 한 항에 들고, 그 항은 원소가 $k$개 이상인 모형에서 참이다. (2)는 (1)의 특수한 경우이고, (3)은 원소가 $n$개인 구조에 (2)를 쓴다. (4)는 $\{\neg A\}$에 (3)을 쓴다.
:::

:::hint
(1)에서 $A_{\ge k}$가 참이면 $j \le k$인 $A_{\ge j}$도 참이라는 것은 [[sentences-about-size|크기를 말하는 문장]]의 (7)이다. (2)에서 $|D| \ge n$이면 $D$가 원소를 $n$개 갖는 부분집합을 갖는다는 것은 같은 항목의 (6)과 (4)를 함께 쓴다.
:::

:::proof
**(1)** 자연수 $k$마다 $\Gamma_k = \Gamma \cup \{A_{\ge j} : j \in \mathbb{N},\ j \le k\}$로 두자. [[sentences-about-size|크기를 말하는 문장]]의 (1)에 의해 $\Gamma_k \subseteq \mathrm{Sent}_L$이고, $(\Gamma_k)$는 $\mathrm{Sent}_L$의 증가하는 집합열이며 그 합집합은 $\Gamma \cup \Gamma_\infty$이다.

$\Gamma \cup \Gamma_\infty$의 유한 부분집합 $\Delta$를 잡자. [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 $\Delta \subseteq \Gamma_N$인 자연수 $N$이 있다. 가정에 의해 정의역이 원소를 $N$개 갖는 부분집합을 갖는 $\Gamma$의 모형 $\mathfrak{M}$이 있고, [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 $\mathfrak{M}$은 $L$-구조로 잡을 수 있다. 크기를 말하는 문장의 (4)에 의해 $\mathfrak{M} \models A_{\ge N}$이고, $j \le N$이면 같은 항목의 (7)에 의해 $\{A_{\ge N}\} \models A_{\ge j}$이므로 $\mathfrak{M} \models A_{\ge j}$이다. 그래서 $\mathfrak{M} \models \Gamma_N$이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{M} \models \Delta$이다. 따라서 $\Gamma \cup \Gamma_\infty$는 유한 만족가능하다.

[[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (1)에 의해 정의역 $D'$이 가산인 $L$-구조 $\mathfrak{M}'$으로서 $\mathfrak{M}' \models \Gamma \cup \Gamma_\infty$인 것이 있다. 만족은 자유변수의 값으로 정해진다의 (6)에 의해 $\mathfrak{M}' \models \Gamma$이고 $\mathfrak{M}' \models \Gamma_\infty$이며, 크기를 말하는 문장의 (8)에 의해 $D'$은 무한집합이다. $D'$은 가산이고 유한집합이 아니므로 [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산 무한이다.

**(2)** 자연수 $n$에 대해, 가정의 모형 $\mathfrak{M}$의 정의역 $D$가 원소를 $n$개 갖는 부분집합을 갖는다는 것을 보이면 (1)에 의해 끝난다. $n = 1$이면 [[sentences-about-size|크기를 말하는 문장]]의 (4)에 의해 $A_{\ge 1}$은 타당하므로 $\mathfrak{M} \models A_{\ge 1}$이고, 같은 (4)에 의해 $D$는 원소를 $1$개 갖는 부분집합을 갖는다. $n \ge 2$이면 $|D| \ge n$이므로 $|D| \le n - 1$이 아니고, 크기를 말하는 문장의 (6)을 $n - 1$에 쓰면 $\mathfrak{M} \not\models \neg A_{\ge n}$이다. 만족은 자유변수의 값으로 정해진다의 (4)의 (ii)에 의해 $\mathfrak{M} \models A_{\ge n}$이고, 크기를 말하는 문장의 (4)에 의해 $D$는 원소를 $n$개 갖는 부분집합을 갖는다.

**(3)** 그런 $\Lambda$가 있다고 하자. 자연수 $n$마다 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\{1, \dots, n\}$인 $L$-구조 $\mathfrak{M}_n$이 있다. [[finite-set]]의 (F2)에 의해 $\{1, \dots, n\}$은 원소를 $n$개 갖는 유한집합이므로 $\mathfrak{M}_n \models \Lambda$이고 $|\{1, \dots, n\}| = n$이다. (2)에 의해 $\Lambda$는 정의역 $D$가 가산 무한인 $L$-구조를 모형으로 갖는다. [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (3)에 의해 $D$는 무한집합인데, $\Lambda$의 성질에 의해 $D$는 유한집합이다. 이것은 모순이다.

**(4)** 그런 $A$가 있다고 하자. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $\neg A$는 $L$-문장이다. 모든 $L$-구조 $\mathfrak{M}$에서, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models \neg A$인 것은 정확히 $\mathfrak{M} \not\models A$일 때, 곧 $\mathfrak{M}$의 정의역이 무한집합이 아닐 때, 곧 유한집합일 때이다. 그래서 $\Lambda = \{\neg A\}$는 (3)이 없다고 한 집합이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[단사이면 전사라는 문장]
$f = f^1_1$을 한 자리 함수 기호로 두고 $L = \{f\}$, $x = x_1$, $y = x_2$라 합시다. $L$-문장
$$
\begin{aligned}
A = \bigl(&\forall x \forall y\, (f x \doteq f y \to x \doteq y) \\
&\to \forall y \exists x\, f x \doteq y\bigr)
\end{aligned}
$$
을 생각합니다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4), (5)로 풀면, $L$-구조 $\mathfrak{M}$에서 앞부분이 참인 것은 정확히 $f^{\mathfrak{M}} : D \to D$(한 자리 기호열 $\langle a \rangle$을 $a$로 읽은 것)가 단사일 때이고, 뒷부분이 참인 것은 정확히 그것이 전사일 때입니다. 그래서 $\mathfrak{M} \models A$는 "$f^{\mathfrak{M}}$이 단사이면 전사"라는 뜻입니다.

정의역 $D$가 유한집합이면 $\mathfrak{M} \models A$입니다. $f^{\mathfrak{M}}$이 단사이면 $D$에서 상 $f^{\mathfrak{M}}(D) \subseteq D$로의 단사가 있으므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 의해 $f^{\mathfrak{M}}(D) = D$이기 때문입니다. 한편 정의역이 $\mathbb{Z}_{\ge 0}$이고 $f$를 $n$에서 $n + 1$로 해석한 구조에서는 단사이지만 $0$이 상에 없으므로 $A$가 거짓입니다. 그러나 $A$가 정확히 유한 구조에서 참인 것은 아닙니다. 정의역이 $\mathbb{Z}_{\ge 0}$이고 $f$를 항등함수로 해석한 구조에서 $A$는 참입니다. 그래서 $\neg A$가 참인 구조는 모두 정의역이 무한이지만, 정의역이 무한인 구조가 모두 $\neg A$를 참으로 만들지는 않습니다. (3)과 (4)에 의해, 어떤 문장이나 문장의 집합을 골라도 이런 틈은 남습니다.
:::

:::counterexample[원소가 둘 이하인 구조만 모형으로 갖는 문장]
(3)은 유한 구조 **전부**를 가려내는 집합이 없다는 것이고, 유한 구조의 일부만 모형으로 갖는 집합은 있습니다. $L = \emptyset$이고 $\Gamma = \{\neg A_{\ge 3}\}$이면 [[sentences-about-size|크기를 말하는 문장]]의 (6)에 의해 $\Gamma$의 모형은 정확히 정의역이 유한집합이고 원소가 $2$개 이하인 구조입니다. 이 $\Gamma$는 원소가 $3$개 이상인 유한 모형을 갖지 않으므로 (2)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\Gamma_\infty$는 정확히 무한 구조에서 참인 집합인데 (4)와 어긋나지 않는가?]
어긋나지 않습니다. (4)는 문장 **하나**에 대한 것입니다. $\Gamma_\infty$는 무한집합이고, 그 유한 부분집합의 문장은 모두 어떤 $n$에서 $A_{\ge j}$($j \le n$) 꼴이어서 [[sentences-about-size|크기를 말하는 문장]]의 (7)에 의해 $A_{\ge n}$이 귀결합니다. 그래서 그 유한 부분집합은 원소가 $n$개인 구조에서도 참입니다. 문장 하나 $A$가 무한을 말한다면 $\{A\}$가 그 자신의 유한 부분집합이어서 이런 일이 일어날 수 없습니다.
:::

:::check[(2)의 가정을 "어떤 자연수 $n$에 대해 원소가 $n$개 이상인 유한 모형이 있다"로 바꾸면 결론이 성립하는가?]
성립하지 않습니다. 반례 '원소가 둘 이하인 구조만 모형으로 갖는 문장'의 $\Gamma = \{\neg A_{\ge 3}\}$은 원소가 $2$개인 유한 모형을 갖지만, 정의역이 무한인 모형은 [[sentences-about-size|크기를 말하는 문장]]의 (6)에 의해 갖지 않습니다. 모든 $n$에 대해 그런 모형이 있어야 합니다.
:::
