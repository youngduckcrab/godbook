---
title: 산술의 비표준 모형
title_en: Nonstandard Model of Arithmetic
aliases: [비표준 모형, 산술의 비표준 모형의 존재, 숫자항, nonstandard model of arithmetic, non-standard model, numeral]
kind: theorem
field: logic-foundations
msc: ["03C62", "03H15"]
level: undergrad
summary: 산술의 표준 모형 𝔑 에서 참인 L_A-문장을 모두 참으로 만들지만 𝔑 과 동형이 아닌 L_A-구조를 산술의 비표준 모형이라 한다. 정의역이 가산 무한이고 모든 숫자항 n 의 값보다 큰 원소를 갖는 비표준 모형이 있다. 새 상수 기호 ċ 를 더해 모든 n 에서 'n < ċ' 를 덧붙인 집합에 콤팩트성 정리를 쓰고 L_A 로 축소한다. 그래서 1차 문장은 𝔑 을 동형을 빼고 하나로 정하지 못한다.
requires: [first-order-language, string-of-symbols, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, isomorphic-structures, compactness-theorem, sentences-about-size, lindenbaum-lemma-propositional, sequence-of-sets, recursion-theorem, mathematical-induction, well-ordering-principle, natural-numbers-are-infinite, countably-infinite-set, injective-surjective-bijective]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Non-standard Models of Arithmetic 절, 정의, 숫자항의 줄임, 정의 standard, Theorem thm:non-std 와 그 증명, content/model-theory/basics/nonstandard-arithmetic.tex:10–64; Models of Arithmetic 장, Standard Models of Arithmetic 절, Proposition prop:standard-domain 과 그 증명, content/model-theory/models-of-arithmetic/standard-models.tex:25–41; Non-Standard Models 절, content/model-theory/models-of-arithmetic/non-standard-models.tex:18–113"
    checked: original
    note: "출처의 언어 L_N(12–15행)은 상수 0, 두 자리 술어 <, 한 자리 함수 ′, 두 자리 함수 +, × 이고, 이 사이트의 L_A 와 같은 기호를 다른 이름으로 쓴 것이다. 표준 모형(17–21행)의 정의역은 Nat = {0, 1, 2, …} 이고, 이 사이트는 정의역을 ℤ_{≥0} 으로 적는다(L-구조 (4)). 출처는 𝔑 에서 참인 문장 전체를 'True arithmetic' Th(𝔑)(22행)로 부르고, 이 항목은 그것에 기호를 두지 않고 증명 안에서 Θ 로 쓴다. 출처는 0 에 ′ 를 n 번 붙인 항을 n̄ 로 줄여 쓴다(26–28행). 이 항목의 숫자항은 같은 항을 재귀 정리로 정의한 것이고, 그 값이 𝔑 에서 n 이라는 것을 (1)에 진술한다. 출처의 '표준' 의 정의(30–33행)는 𝔑 ≅ 𝔐 이고, 이 항목의 비표준 모형은 그 부정에 '𝔑 에서 참인 문장을 모두 참으로 만든다' 를 더한 것이다. 출처의 Theorem thm:non-std(35–37행)는 'There are non-standard enumerable models of true arithmetic' 이고, 증명(39–64행)은 새 상수 c 와 {n̄ < c : n ∈ Nat} 를 더한 이론이 '유한 만족가능하므로' 콤팩트성으로 모형을 갖고 아래 방향 뢰벤하임–스콜렘 정리로 가산으로 잡을 수 있다고 한 뒤, 동형 h 가 있으면 h(n) = c^M 인 n 이 있어 c^M 이 0 에 * 를 n 번 쓴 값이 되고 n̄ < c 와 < 의 비반사성에 어긋난다고 한다. 이 증명은 유한 만족가능을 보이지 않는다. 이 항목은 ċ 를 N + 1 로 해석한 𝔑 의 확장으로 보인다. 이 증명의 모형 M 은 c 를 해석하는 구조이고 L_N 으로 축소하는 단계가 이 증명에는 없다. 이 항목은 L_A 로 축소한 뒤 동형이 아님을 보인다. 출처가 'by the proof of thm:isom' 이라고 하는 곳은 이 사이트의 구조의 동형 (2)이고, 가산은 이 사이트의 콤팩트성 정리 (1)이 함께 준다. 정의역이 무한이라는 것은 출처의 두 증명(이 절과 아래 non-standard-models.tex 의 것)에 없고, 이 항목은 Γ_∞ ⊆ Θ 로 보인다. 같은 출처의 Models of Arithmetic 장 Non-Standard Models 절(non-standard-models.tex:78–113)은 TA 에 새 상수 c 와 모든 n 에 대한 c ≠ n̄ 를 더한 집합으로 '가산인 비표준 모형이 있다' 를 증명한다. 93–97행에서 c 를 잊어 L_A-구조로 바꾸고, 100–112행에서 유한 부분집합에 든 c ≠ n̄ 가운데 가장 큰 k 를 잡아 c 를 k + 1 로 해석한 𝔑 의 확장으로 유한 만족가능을 보인다. 이 항목의 (3)의 축소와 유한 만족가능 논증과 같은 길이다. (2)의 증명에서 동형사상이 숫자항의 값을 숫자항의 값으로 보내고 전사이므로 b 가 어떤 숫자항의 값이 된다는 걸음은 출처 standard-models.tex:25–41 의 Proposition prop:standard-domain(표준 구조의 정의역은 숫자항의 값 전체이다)의 증명과 같은 길이다. non-standard-models.tex:34–47 의 명제는 어떤 n̄ 의 값도 아닌 원소(비표준 수)를 가진 L_A-구조는 비표준이라는 것이고, 같은 길로 증명한다."
  - ref: open-logic-project-text
    loc: "Non-standard Models of Arithmetic 절, 비표준 모형의 성질 목록의 1·2·4·5·6·7번, content/model-theory/basics/nonstandard-arithmetic.tex:75–109"
    checked: original
    note: "출처는 비표준 모형 M 의 성질을 늘어놓으며, 1번(82–84행)에서 ∀x ¬x < x 가 𝔑 에서 참이므로 M 에서 참이라고 하고 2번(85–87행)에서 같은 논증으로 ≺ 가 선형 순서라고 하며, 4번(89–90행)에서 M 의 모든 원소가 그 다음 원소보다 ≺-작다고 적는다. (2)의 증명이 비반사성을 얻는 길은 1번과 같고, 예시 '비표준 모형에서 $b$ 다음의 원소'는 2번과 4번의 문장을 b 에 쓴 것이다. 5번(91–97행)은 표준 부분 밖의 원소가 있어야 하고 그렇지 않으면 정리의 증명의 h 가 동형사상이 된다고 적는다. 반례 '모든 숫자항보다 큰 원소가 없는 표준 모형'은 출처 compactness.tex:158–160 의 문제 첫 문장과 같은 사실이다. 6번(98–105행)은 비표준 원소가 모든 표준 원소보다 크다고 하고, 7번(106–109행)은 x = y* 일 때 둘 가운데 하나가 비표준이면 둘 다 비표준이라고 적는다. 예시 '비표준 모형에서 $b$ 다음의 원소'의 결론(b 다음의 원소도 모든 숫자항의 값보다 크다)은 이 두 성질을 함께 쓴 것과 같은 사실이다."
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, 문제, content/first-order-logic/completeness/compactness.tex:156–167"
    checked: original
    note: "출처의 문제는 표준 모형에서 모든 n̄ < x 를 만족시키는 원소가 없다는 것을 적고, 콤팩트성 정리로 표준 모형에서 참인 산술 문장이 모두 참이면서 그런 원소를 갖는 구조가 있음을 보이라고 한다. 이 항목의 (3)은 그 문제가 보이라는 구조가 있다는 것에, 그 구조의 정의역이 가산 무한이고 그 구조가 산술의 비표준 모형이라는 것을 더해 진술한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 진술 끝의 증명 없는 주장을 (3)으로 올리고 설명 문장 7건과 출처 겹침 5건을 보완"
updated: 2026-12-16
---

:::statement
상수 기호, 함수 기호 $f^k_n$과 언어는 [[first-order-language|1차 언어]]의 것이고, $\langle \dots \rangle$은 [[string-of-symbols|기호열]]의 것이며, 항, 닫힌 항, $\mathrm{CTrm}_M$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\mathrm{Sent}_L$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$, $\mathbb{Z}_{\ge 0}$과 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 닫힌 항의 값 $t^{\mathfrak{M}}$, 문장의 참 $\mathfrak{M} \models A$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 동형과 $\cong$는 [[isomorphic-structures|구조의 동형]]의 것이다. 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다.

**숫자항.** [[recursion-theorem|재귀 정리]]로 함수 $u : \mathbb{N} \to \mathrm{CTrm}_{L_A}$를 $u(1) = \langle \dot{0} \rangle$, 자연수 $k$에서 $u(k + 1) = \dot{s}\, u(k)$로 정하고, $n \in \mathbb{Z}_{\ge 0}$마다 $\underline{n} = u(n + 1)$로 둔다. $\underline{n}$을 $n$의 **숫자항**(numeral)이라 한다. 곧 $\underline{0} = \dot{0}$이고 $\underline{n + 1} = \dot{s}\, \underline{n}$이다.

**비표준 모형.** $L_A$-구조 $\mathfrak{M}$이 $\mathfrak{N}$에서 참인 $L_A$-문장을 모두 참으로 만들고 $\mathfrak{N}$과 동형이 아닐 때, $\mathfrak{M}$을 **산술의 비표준 모형**(nonstandard model of arithmetic)이라 한다.

다음이 성립한다.

1. (숫자항의 값) $\underline{n}$은 닫힌 $L_A$-항이다. $L_A \subseteq M$인 어휘 $M$과 $M$-구조 $\mathfrak{M}$에서 $\underline{0}^{\mathfrak{M}} = \dot{0}^{\mathfrak{M}}$이고 $\underline{n + 1}^{\mathfrak{M}} = \dot{s}^{\mathfrak{M}}(\underline{n}^{\mathfrak{M}})$이다. 특히 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\underline{n}^{\mathfrak{N}} = n$이다.
2. (판정) $L_A$-구조 $\mathfrak{M}$이 $\mathfrak{N}$에서 참인 $L_A$-문장을 모두 참으로 만들고, 그 정의역에 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\langle \underline{n}^{\mathfrak{M}}, b \rangle \in \dot{<}^{\mathfrak{M}}$인 원소 $b$가 있으면, $\mathfrak{M}$은 산술의 비표준 모형이다.
3. (존재) 정의역이 가산 무한이고, 그 정의역에 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\langle \underline{n}^{\mathfrak{M}}, b \rangle \in \dot{<}^{\mathfrak{M}}$인 원소 $b$가 있는 산술의 비표준 모형 $\mathfrak{M}$이 있다.

$\mathfrak{N}$의 정의역 $\mathbb{Z}_{\ge 0}$도 가산 무한이므로, (3)의 모형이 $\mathfrak{N}$과 다른 것은 정의역의 크기 때문이 아니다.
:::

:::english
For $n \in \mathbb{Z}_{\ge 0}$ the **numeral** $\underline{n}$ is the closed $L_A$-term with $\underline{0} = \dot{0}$ and $\underline{n+1} = \dot{s}\,\underline{n}$. An $L_A$-structure in which every $L_A$-sentence true in $\mathfrak{N}$ is true, but which is not isomorphic to $\mathfrak{N}$, is a **nonstandard model of arithmetic**.

1. In every structure $\mathfrak{M}$ interpreting $L_A$, $\underline{0}^{\mathfrak{M}} = \dot{0}^{\mathfrak{M}}$ and $\underline{n+1}^{\mathfrak{M}} = \dot{s}^{\mathfrak{M}}(\underline{n}^{\mathfrak{M}})$; in particular $\underline{n}^{\mathfrak{N}} = n$.
2. If an $L_A$-structure $\mathfrak{M}$ makes true every $L_A$-sentence true in $\mathfrak{N}$ and has an element $b$ with $\langle \underline{n}^{\mathfrak{M}}, b \rangle \in \dot{<}^{\mathfrak{M}}$ for all $n$, then $\mathfrak{M}$ is a nonstandard model of arithmetic.
3. There is a nonstandard model of arithmetic with countably infinite domain containing such an element $b$.
:::

## 직관

$\mathfrak{N}$에서 참인 $L_A$-문장을 모두 모으면, 수의 덧셈, 곱셈, 순서에 대해 1차 문장으로 말할 수 있는 참인 것이 모두 들어 있습니다. 그런데도 이 문장들은 $\mathfrak{N}$을 동형을 빼고 하나로 정하지 못합니다. 이 문장들을 모두 참으로 만들면서 "모든 수 $0, 1, 2, \dots$보다 큰 원소"를 갖는 구조가 있기 때문입니다.

그런 구조를 얻는 길은 [[compactness-theorem|콤팩트성 정리 (1차 논리)]]입니다. 새 상수 기호 $\dot{c}$를 더하고 "$\underline{n} < \dot{c}$"를 모든 $n$에 대해 덧붙입니다. 이 문장들의 유한 개는 $\dot{c}$를 충분히 큰 자연수로 해석한 $\mathfrak{N}$이 모두 참으로 만듭니다. 그래서 전체도 모형을 갖고, 그 모형에서 $\dot{c}$의 값이 모든 숫자항의 값보다 큰 원소입니다. 마지막에 $\dot{c}$의 해석을 버리면 $L_A$-구조가 남습니다.

이 구조가 $\mathfrak{N}$과 동형이 아니라는 것은 $\mathfrak{N}$의 원소가 모두 숫자항의 값이라는 데서 옵니다. 동형사상은 숫자항의 값을 숫자항의 값으로 보내므로, 동형이라면 $b$도 어떤 숫자항 $\underline{k}$의 값이어야 하고, 그러면 $\underline{k} < \underline{k}$가 되어 "어떤 수도 자기보다 작지 않다"는 참인 문장에 어긋납니다.

## 증명

:::idea
(1)은 재귀와 항의 값의 계산이다. (2)는 동형사상이 숫자항의 값을 지킨다는 것과 $\forall x_1 \neg\, x_1 \mathrel{\dot{<}} x_1$이 $\mathfrak{N}$에서 참이라는 것을 쓴다. (3)은 상수 기호 $\dot{c} = f^0_2$를 더한 언어에서 콤팩트성 정리를 쓰고 $L_A$로 축소한 뒤 (2)를 쓴다.
:::

:::hint
(3)에서 유한 부분집합은 $\Theta \cup \{\underline{n} \mathrel{\dot{<}} \dot{c} : n \le N\}$에 들어간다([[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)). 이것은 $\dot{c}$를 $N + 1$로 해석한 $\mathfrak{N}$의 확장에서 참이다. 정의역이 무한이라는 것은 $\Gamma_\infty$가 $\mathfrak{N}$에서 참이라는 데서 온다.
:::

:::proof
아래에서 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합을 $\Theta = \{A \in \mathrm{Sent}_{L_A} : \mathfrak{N} \models A\}$로 쓴다.

**(1)** $g(k, t) = \dot{s}\, t$로 두면, $t$가 닫힌 $L_A$-항일 때 [[term-and-first-order-formula|항과 1차 논리식]]의 (2)에 의해 $\dot{s}\, t$는 $L_A$-항이고, 같은 항목의 (1)에 의해 $\dot{s}\, t$에 나오는 기호는 $\dot{s}$와 $t$에 나오는 기호이므로 변수가 나오지 않는다. 그래서 $g$는 $\mathbb{N} \times \mathrm{CTrm}_{L_A}$에서 $\mathrm{CTrm}_{L_A}$로의 함수이고, $\langle \dot{0} \rangle$도 닫힌 $L_A$-항이므로 재귀 정리가 $u$를 정하며 $\underline{n}$은 닫힌 $L_A$-항이다. 같은 항목의 (4)에 의해 $\underline{n}$은 닫힌 $M$-항이기도 하다.

[[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 $\underline{0}^{\mathfrak{M}} = \langle \dot{0} \rangle^{\mathfrak{M}} = \dot{0}^{\mathfrak{M}}$이고 $\underline{n + 1}^{\mathfrak{M}} = (\dot{s}\, \underline{n})^{\mathfrak{M}} = \dot{s}^{\mathfrak{M}}(\underline{n}^{\mathfrak{M}})$이다. $\mathfrak{N}$에서는 $k \in \mathbb{N}$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $u(k)^{\mathfrak{N}} = k - 1$을 보인다. $u(1)^{\mathfrak{N}} = \dot{0}^{\mathfrak{N}} = 0$이고, $u(k)^{\mathfrak{N}} = k - 1$이면 $u(k + 1)^{\mathfrak{N}} = \dot{s}^{\mathfrak{N}}(k - 1) = k$이다. 그래서 $\underline{n}^{\mathfrak{N}} = u(n + 1)^{\mathfrak{N}} = n$이다.

**(2)** $\mathfrak{M} = (D, I)$와 $b$가 (2)의 가정을 만족하고, 동형사상 $h$가 있다고 하자. [[isomorphic-structures|구조의 동형]]의 (1)에 의해 $h$를 $\mathfrak{N}$에서 $\mathfrak{M}$으로의 동형사상으로 잡을 수 있다. $h : \mathbb{Z}_{\ge 0} \to D$는 전사이므로 $h(k) = b$인 $k \in \mathbb{Z}_{\ge 0}$이 있다. (1)과 구조의 동형의 (2)에 의해 $b = h(k) = h(\underline{k}^{\mathfrak{N}}) = \underline{k}^{\mathfrak{M}}$이고, 가정에 의해 $\langle b, b \rangle = \langle \underline{k}^{\mathfrak{M}}, b \rangle \in \dot{<}^{\mathfrak{M}}$이다.

한편 $x = x_1$이고 $E = \neg\, x \mathrel{\dot{<}} x$라 하자. $\operatorname{FV}(E) \subseteq \{x\}$이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)에 의해 $\forall x E$는 $L_A$-문장이다. [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 모든 $a \in \mathbb{Z}_{\ge 0}$에서 $a < a$가 아니므로 $\langle a, a \rangle \notin \dot{<}^{\mathfrak{N}}$이고, [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii), (iii)에 의해 모든 할당 $s$에서 $\mathfrak{N} \models E[s[a/x]]$이다. 만족은 자유변수의 값으로 정해진다의 (5)의 (ii)에 의해 $\mathfrak{N} \models \forall x E$이고, $\forall x E \in \Theta$이다. 가정에 의해 $\mathfrak{M} \models \forall x E$이므로 같은 이유로 모든 $a \in D$에서 $\langle a, a \rangle \notin \dot{<}^{\mathfrak{M}}$이고, $a = b$에서 위와 어긋난다. 따라서 $\mathfrak{M}$은 $\mathfrak{N}$과 동형이 아니고, 산술의 비표준 모형이다.

**(3)** $\dot{c} = f^0_2$로 두자. [[first-order-language|1차 언어]]의 (2)에 의해 $\dot{c}$는 상수 기호이고, $\dot{0} = f^0_1$이며 $\dot{s}$, $\dot{+}$, $\dot{\times}$는 자리수가 $1$ 이상인 함수 기호이고 $\dot{<}$는 관계 기호이므로, 같은 (2)의 쌍 $(k, n)$의 유일성에 의해 $\dot{c} \notin L_A$이다. $L' = L_A \cup \{\dot{c}\}$는 언어이다. $n \in \mathbb{Z}_{\ge 0}$마다 $B_n = \underline{n} \mathrel{\dot{<}} \dot{c}$로 두면 $B_n$은 원자 $L'$-논리식이고 그 안의 항이 닫힌 항이므로 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $L'$-문장이다. 같은 항목의 (1)에 의해 $\Theta \subseteq \mathrm{Sent}_{L'}$이다. $\Delta = \Theta \cup \{B_n : n \in \mathbb{Z}_{\ge 0}\}$으로 둔다.

*유한 만족가능.* 자연수 $k$마다 $\Delta_k = \Theta \cup \{B_n : n \in \mathbb{Z}_{\ge 0},\ n \le k\}$로 두면 $(\Delta_k)$는 $\mathrm{Sent}_{L'}$의 증가하는 집합열이고, $B_0 \in \Delta_1$이므로 그 합집합은 $\Delta$이다. $\Delta$의 유한 부분집합 $\Delta'$은 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 어떤 $\Delta_N$에 들어간다. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)를 $a = N + 1$에 쓰면 $\dot{c}$를 $N + 1$로 해석하는 $\mathfrak{N}$의 $L'$으로의 확장 $\mathfrak{N}_N$이 있다. 같은 항목의 (2)의 (iii)에 의해 $\mathfrak{N}_N \models \Theta$이다. $n \le N$이면 같은 (2)의 (i)과 (1)에 의해 $\underline{n}^{\mathfrak{N}_N} = \underline{n}^{\mathfrak{N}} = n$이고, $\dot{c}^{\mathfrak{N}_N} = N + 1$이며 $n < N + 1$이므로 $\langle n, N + 1 \rangle \in \dot{<}^{\mathfrak{N}} = \dot{<}^{\mathfrak{N}_N}$이다. 그래서 항의 값과 만족의 (2)의 (ii)에 의해 $\mathfrak{N}_N \models B_n$이다. 따라서 $\mathfrak{N}_N \models \Delta_N$이고 $\mathfrak{N}_N \models \Delta'$이다.

*모형.* [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (1)에 의해 정의역 $D$가 가산인 $L'$-구조 $\mathfrak{M}'$으로서 $\mathfrak{M}' \models \Delta$인 것이 있다. $\mathfrak{M} = \mathfrak{M}'|_{L_A}$로 두고 $b = \dot{c}^{\mathfrak{M}'}$으로 두자. 구조의 축소와 확장의 (1)에 의해 $\mathfrak{M}$은 정의역이 $D$인 $L_A$-구조이고 $\dot{<}^{\mathfrak{M}} = \dot{<}^{\mathfrak{M}'}$이며, 같은 항목의 (2)의 (iii)에 의해 $\mathfrak{M} \models \Theta$이다. $n \in \mathbb{Z}_{\ge 0}$이면 $\mathfrak{M}' \models B_n$이므로 항의 값과 만족의 (2)의 (ii)에 의해 $\langle \underline{n}^{\mathfrak{M}'}, b \rangle \in \dot{<}^{\mathfrak{M}'}$이고, 구조의 축소와 확장의 (2)의 (i)에 의해 $\underline{n}^{\mathfrak{M}'} = \underline{n}^{\mathfrak{M}}$이므로 $\langle \underline{n}^{\mathfrak{M}}, b \rangle \in \dot{<}^{\mathfrak{M}}$이다. (2)에 의해 $\mathfrak{M}$은 산술의 비표준 모형이다.

*가산 무한.* [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (2)에 의해 $\mathbb{N} \subseteq \mathbb{Z}_{\ge 0}$인 $\mathbb{Z}_{\ge 0}$은 무한집합이므로, [[sentences-about-size|크기를 말하는 문장]]의 (1)과 (8)에 의해 $\Gamma_\infty \subseteq \Theta$이다. 그래서 $\mathfrak{M} \models \Gamma_\infty$이고, 같은 항목의 (8)에 의해 $D$는 무한집합이다. $D$는 가산이고 유한집합이 아니므로 [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산 무한이다.
:::

## 예시와 반례

:::example[비표준 모형에서 $b$ 다음의 원소]
(3)의 모형 $\mathfrak{M}$과 원소 $b$를 생각합시다. 문장 $\forall x_1\, x_1 \mathrel{\dot{<}} \dot{s}\, x_1$은 $\mathfrak{N}$에서 참인 $L_A$-문장입니다($n < n + 1$). 그래서 $\mathfrak{M}$에서도 참이고, $\langle b, \dot{s}^{\mathfrak{M}}(b) \rangle \in \dot{<}^{\mathfrak{M}}$입니다. 마찬가지로
$$
\begin{aligned}
\forall x_1 \forall x_2 \forall x_3 \bigl(&(x_1 \mathrel{\dot{<}} x_2 \land x_2 \mathrel{\dot{<}} x_3) \\
&\to x_1 \mathrel{\dot{<}} x_3\bigr)
\end{aligned}
$$
도 $\mathfrak{N}$에서 참이므로, 모든 $n$에서 $\langle \underline{n}^{\mathfrak{M}}, \dot{s}^{\mathfrak{M}}(b) \rangle \in \dot{<}^{\mathfrak{M}}$입니다. 그래서 (2)의 $b$ 자리에 $\dot{s}^{\mathfrak{M}}(b)$를 놓아도 됩니다. 이런 식으로 $\mathfrak{N}$에서 참인 문장마다 $\mathfrak{M}$의 원소에 대한 사실이 하나씩 생깁니다.
:::

:::counterexample[모든 숫자항보다 큰 원소가 없는 표준 모형]
$\mathfrak{N}$에는 (2)의 $b$가 없습니다. $b \in \mathbb{Z}_{\ge 0}$이면 (1)에 의해 $\underline{b}^{\mathfrak{N}} = b$인데, [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $b < b$가 아니므로 $\langle \underline{b}^{\mathfrak{N}}, b \rangle \notin \dot{<}^{\mathfrak{N}}$이기 때문입니다. 그래서 (3)의 모형에는 $\mathfrak{N}$에 없는 종류의 원소가 있고, 그런 원소가 있다는 것이 동형이 아닌 까닭입니다.
:::

## 확인 질문

:::check[(3)의 증명에서 $\dot{c}$를 $\mathfrak{N}$의 확장에서 $N + 1$ 대신 $N$으로 해석하면 어디서 막히는가?]
$B_N = \underline{N} \mathrel{\dot{<}} \dot{c}$가 거짓이 됩니다. $\underline{N}$의 값과 $\dot{c}$의 값이 둘 다 $N$이고 $N < N$이 아니기 때문입니다. $\Delta_N$에는 $B_N$이 들어 있으므로, $N$보다 큰 값으로 해석해야 합니다.
:::

:::check[(3)의 모형을 $L_A$로 축소하지 않으면 (2)를 쓸 수 있는가?]
쓸 수 없습니다. (2)와 비표준 모형의 정의는 $L_A$-구조에 대한 것이고, $\mathfrak{M}'$은 $\dot{c}$도 해석하는 $L'$-구조입니다. [[isomorphic-structures|구조의 동형]]도 같은 어휘의 구조 사이에서 정의되므로, $\mathfrak{N}$과 견주려면 먼저 $L_A$로 축소해야 합니다.
:::
