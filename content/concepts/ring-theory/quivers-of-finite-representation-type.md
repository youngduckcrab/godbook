---
title: 유한 표현형 퀴버의 분류
title_en: Classification of Quivers of Finite Representation Type
aliases: [가브리엘의 분류 정리, 유한형 퀴버, 유한 표현형, 딘킨 퀴버의 특징짓기, finite representation type, quivers of finite type, representation-finite quivers]
kind: theorem
field: ring-theory
msc: ["16G20", "16G60"]
level: undergrad
summary: 퀴버의 직기약 표현이 동형을 빼고 유한 개인 것은 정확히 모든 연결 성분이 딘킨 퀴버일 때이고, 정확히 티츠 형식이 양의 정부호일 때이다. 그때 직기약 표현은 티츠 형식의 값이 1인 양의 벡터와 하나씩 짝을 이루며, 이 판정은 화살표의 방향과 체에 상관없다.
requires:
  - field
  - quiver
  - representation-of-a-quiver
  - tits-form-of-a-quiver
  - indecomposable-module
  - components-of-a-graph
  - tits-form-of-dynkin-quivers
  - euclidean-graphs
  - positive-roots-as-vectors-with-tits-form-one
  - euclidean-quivers-have-infinitely-many-indecomposables
  - pigeonhole-principle
  - gabriel-theorem-for-dynkin-quivers
  - extension-by-zero-from-a-subquiver
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "5.3절, Corollary 5.3.3, p.19; 5.1절, Theorem 5.1.1, p.17; 10절 머리말, p.33"
    checked: original
    note: "Corollary 5.3.3 은 연결 퀴버의 직기약 표현의 동형류가 유한 개인 것은 정확히 바탕 그래프가 딘킨 도형일 때라는 것이고, (1)의 (가)와 (나)가 같다는 것을 연결 퀴버에서 말한 것이다. 증명의 길도 같다. (2)는 연결 성분마다 Theorem 5.1.1 을 쓴 것이다. 예시 '부분공간 퀴버는 셋까지만'의 n ≤ 3 과 n = 4 의 경우는 10절 머리말에 적혀 있다. 확인 질문 '유한 표현형인 퀴버의 부분 퀴버도 유한 표현형일까요?'에서 표현을 영으로 늘리는 것은 Corollary 5.3.3 의 증명의 방법이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.1절, Theorem 1.2, p.6; 5.1절, Problem 5.4, p.80"
    checked: original
    note: "Theorem 1.2 는 유한형이라는 성질이 화살표의 방향에 상관없다는 것과 연결된 경우의 그래프의 목록이다. Problem 5.4 는 유한형이면 딘킨이라는 방향을 차원의 비교로 보이는 문제이고, 이 항목은 그 방법 대신 끝없는 열을 직접 만든 앞 정리를 쓴다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.3 Finite versus infinite, Theorem 1.3, p.4–5"
    checked: original
    note: "출처는 연결이라는 가정 없이, 유한 표현형인 것과 유한 개의 딘킨 퀴버로 이루어진 것이 같다고 적는다. (1)의 (가)와 (나)가 이것이다. 출처는 퀴버에 방향 있는 순환이 없다고 두며, 바일 군이 유한군이라는 것을 동치인 조건으로 함께 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|퀴버]]이다. 단순 퀴버, 이음 그래프 $G_Q$, 연결 성분의 퀴버 $Q[C]$는 그 항목의 것이고, 표현, 차원벡터, $\mathbb{Z}^{Q_0}$, $x \ge 0$은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, $q_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. 표현은 모두 $F$ 위의 유한차원 표현이다.

**유한 표현형.** $Q$의 직기약 표현 $Z_1, \dots, Z_N$이 있어($N \ge 0$) $Q$의 모든 직기약 표현이 이 가운데 정확히 하나와 동형일 때, $Q$를 $F$ 위에서 **유한 표현형**(finite representation type)이라 한다.

다음이 성립한다.

1. (분류) 다음은 서로 같다.
   - (가) $Q$는 $F$ 위에서 유한 표현형이다.
   - (나) $G_Q$의 모든 [[components-of-a-graph|연결 성분]] $C$에서 $Q[C]$는 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이다.
   - (다) $0$이 아닌 모든 $x \in \mathbb{Z}^{Q_0}$에서 $q_Q(x) > 0$이다.
   - (라) $x \ge 0$이고 $x \ne 0$인 모든 $x \in \mathbb{Z}^{Q_0}$에서 $q_Q(x) > 0$이다.
   - (마) $Q$는 단순 퀴버이고 $G_Q$는 [[euclidean-graphs|유클리드 그래프]]를 부분그래프로 갖지 않는다.

   특히 $Q$가 연결 퀴버이면, $Q$가 $F$ 위에서 유한 표현형인 것은 정확히 $Q$가 딘킨 퀴버일 때이다.
2. (목록) (1)의 조건이 성립한다고 하자. $V$를 $\underline{\dim}\,V$로 보내면, (가)의 목록 $\{Z_1, \dots, Z_N\}$에서 $\{x \in \mathbb{Z}^{Q_0} : x \ge 0,\ q_Q(x) = 1\}$로의 전단사이다. $G_Q$의 연결 성분을 한 번씩 늘어놓은 것이 $C_1, \dots, C_r$이고 $Q[C_k]$의 [[positive-roots-as-vectors-with-tits-form-one|양근]]의 개수가 $N_k$이면 $N = N_1 + \cdots + N_r$이다.
3. (유한 표현형이 아닐 때) $Q$가 $F$ 위에서 유한 표현형이 아니면, $Q$의 직기약 표현의 열 $Y(1), Y(2), Y(3), \dots$로서 $m \ne m'$이면 $Y(m)$과 $Y(m')$이 동형이 아닌 것이 있다.
4. (방향과 체) $Q'$이 $Q$에서 화살표의 방향만 바꾼 퀴버이고 $F'$이 체이면, $Q$가 $F$ 위에서 유한 표현형인 것은 정확히 $Q'$이 $F'$ 위에서 유한 표현형일 때이다. 그때 (가)의 $N$은 둘에서 같다.
:::

:::english
Let $F$ be a field and let $Q$ be a quiver. All representations are finite-dimensional representations over $F$.

**Finite representation type.** If there are indecomposable representations $Z_1, \dots, Z_N$ of $Q$ ($N \ge 0$) such that every indecomposable representation of $Q$ is isomorphic to exactly one of them, we say that $Q$ is of **finite representation type** over $F$.

Then the following hold.

1. (Classification) The following are equivalent.
   - (a) $Q$ is of finite representation type over $F$.
   - (b) For every connected component $C$ of $G_Q$, the quiver $Q[C]$ is a Dynkin quiver.
   - (c) $q_Q(x) > 0$ for all nonzero $x \in \mathbb{Z}^{Q_0}$.
   - (d) $q_Q(x) > 0$ for all $x \in \mathbb{Z}^{Q_0}$ with $x \ge 0$ and $x \ne 0$.
   - (e) $Q$ is a simple quiver and $G_Q$ has no Euclidean graph as a subgraph.

   In particular, if $Q$ is a connected quiver, then $Q$ is of finite representation type over $F$ exactly when $Q$ is a Dynkin quiver.
2. (The list) Suppose that the conditions of (1) hold. Sending $V$ to $\underline{\dim}\,V$ is a bijection from the list $\{Z_1, \dots, Z_N\}$ of (a) to $\{x \in \mathbb{Z}^{Q_0} : x \ge 0,\ q_Q(x) = 1\}$. If $C_1, \dots, C_r$ are the connected components of $G_Q$, each listed once, and $N_k$ is the number of positive roots of $Q[C_k]$, then $N = N_1 + \cdots + N_r$.
3. (When the type is not finite) If $Q$ is not of finite representation type over $F$, then there is a sequence $Y(1), Y(2), Y(3), \dots$ of indecomposable representations of $Q$ such that $Y(m)$ and $Y(m')$ are not isomorphic whenever $m \ne m'$.
4. (Orientation and field) If $Q'$ is a quiver obtained from $Q$ by changing only the directions of arrows and $F'$ is a field, then $Q$ is of finite representation type over $F$ exactly when $Q'$ is of finite representation type over $F'$. In that case the number $N$ of (a) is the same for both.
:::

## 직관

어떤 퀴버의 표현을 모두 분류할 수 있을까요? 조각의 목록이 유한하기를 바라는 것은 욕심처럼 보이지만, 그런 퀴버가 있고 그것이 무엇인지도 정확히 알 수 있습니다. 답은 그림 몇 장입니다. 한 줄로 이은 것, 한쪽 끝이 둘로 갈라진 것, 그리고 가지가 셋인 예외 세 개입니다. 리 대수의 분류에서 만난 [[classification-of-connected-dynkin-diagrams|딘킨 도형]] 가운데 겹선이 없는 것들입니다.

두 이론이 같은 그림을 내놓는 까닭은 가운데에 이차형식이 있기 때문입니다. 근계는 양의 정부호인 내적 안에 있고, 직기약 표현이 유한 개라는 조건도 티츠 형식이 양의 정부호라는 조건과 같습니다. 양의 정부호인 이차형식에서 값이 $1$인 정수 벡터는 공처럼 닫힌 영역에 갇혀 있어 유한 개입니다. 값이 $0$ 이하인 양의 벡터가 하나라도 있으면 그 방향으로 길이 열리고 직기약 표현이 끝없이 이어집니다.

이 정리에는 중간이 없습니다. 유한 표현형이 아니면 직기약 표현의 끝없는 열을 실제로 적을 수 있습니다. 그리고 답은 체에도, 화살표의 방향에도 기대지 않습니다. 점을 어떻게 이었는지만 보면 됩니다.

## 증명

:::idea
(가) ⇒ (마) ⇒ (나) ⇒ (다) ⇒ (라) ⇒ (나) ⇒ (가)로 돈다. 표현에 관한 내용은 처음과 끝에만 있고 가운데는 그래프와 이차형식의 일이다.
:::

:::hint
(가) ⇒ (마)는 대우로, 끝없는 비동형 열이 있으면 유한 목록이 없다는 것에서 나온다.
:::

:::hint
연결 성분이 여럿이면 $x$를 성분마다 나누어라. 서로 다른 성분 사이에는 화살표가 없으므로 티츠 형식의 값이 더해진다.
:::

:::proof
$G_Q$의 연결 성분을 한 번씩 늘어놓은 것을 $C_1, \dots, C_r$이라 하고 $Q^{(k)} = Q[C_k]$로 쓰자. 퀴버의 (3)의 (i)에 의해 $Q^{(k)}$는 연결 퀴버이고, 꼭짓점과 화살표는 저마다 정확히 하나의 $Q^{(k)}$에 속한다. $x \in \mathbb{Z}^{Q_0}$을 $C_k$에 제한한 것을 $x^{(k)} \in \mathbb{Z}^{C_k}$로 쓴다.

(ㄱ) $q_Q(x) = \sum_{k=1}^{r} q_{Q^{(k)}}(x^{(k)})$이다. $C_k$에서 $x$와 같고 나머지에서 $0$인 벡터를 $\bar{x}^{(k)}$라 하면 $x = \sum_{k} \bar{x}^{(k)}$이다. 서로 다른 성분 사이에는 화살표가 없으므로 오일러 형식과 티츠 형식의 (4)의 (ii)를 되풀이해 $q_Q(x) = \sum_{k} q_Q(\bar{x}^{(k)})$를 얻고, 그 항목의 (5)의 (i)에 의해 $q_Q(\bar{x}^{(k)}) = q_{Q^{(k)}}(x^{(k)})$이다.

**(1)의 증명.** **(가) ⇒ (마).** (마)가 성립하지 않는다고 하자. [[euclidean-quivers-have-infinitely-many-indecomposables|유클리드 퀴버의 직기약 표현은 끝없이 많다]]의 (3)에 의해 $Q$의 직기약 표현의 열 $Y(1), Y(2), \dots$로서 어느 둘도 동형이 아닌 것이 있다. (가)의 목록 $Z_1, \dots, Z_N$이 있다면, $m \in \{1, \dots, N + 1\}$을 $Y(m) \cong Z_k$인 $k$로 보내는 함수는 $k$가 같으면 $Y(m) \cong Y(m')$이므로 단사이다. 이것은 [[pigeonhole-principle|비둘기집 원리]]의 (1)에 어긋난다.

**(마) ⇒ (나).** $Q$가 단순 퀴버이면 퀴버의 (2)의 (ii)에 의해 $Q^{(k)}$도 단순 퀴버이고 그 바탕 그래프는 $G_Q$의 부분그래프이다. 부분그래프의 부분그래프는 부분그래프이므로 $G_{Q^{(k)}}$는 유클리드 그래프를 부분그래프로 갖지 않는 연결 그래프이다. 딘킨 퀴버와 티츠 형식의 양의 정부호성의 (5)에 의해 $G_{Q^{(k)}}$는 $\mathrm{A}_\ell$, $\mathrm{D}_\ell$, $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ 가운데 하나와 동형이고, $Q^{(k)}$는 딘킨 퀴버이다.

**(나) ⇒ (다).** $x \ne 0$이면 $x^{(k)} \ne 0$인 $k$가 있다. 딘킨 퀴버와 티츠 형식의 양의 정부호성의 (3)에 의해 그런 $k$에서 $q_{Q^{(k)}}(x^{(k)}) > 0$이고 나머지 $k$에서는 $0$이다. (ㄱ)에 의해 $q_Q(x) > 0$이다.

**(다) ⇒ (라).** (라)는 (다)의 일부이다.

**(라) ⇒ (나).** $Q^{(k)}$가 딘킨 퀴버가 아닌 $k$가 있다고 하자. $Q^{(k)}$는 연결 퀴버이므로 딘킨 퀴버와 티츠 형식의 양의 정부호성의 (4)에 의해 $u \ge 0$, $u \ne 0$이고 $q_{Q^{(k)}}(u) \le 0$인 $u \in \mathbb{Z}^{C_k}$가 있다. $C_k$ 밖에서 $0$으로 늘린 $\bar{u}$는 $\bar{u} \ge 0$, $\bar{u} \ne 0$이고 (ㄱ)에 의해 $q_Q(\bar{u}) = q_{Q^{(k)}}(u) \le 0$이므로 (라)에 어긋난다.

**(나) ⇒ (가).** $k$마다 [[gabriel-theorem-for-dynkin-quivers|가브리엘 정리 (딘킨 퀴버)]]의 (3)으로 $Q^{(k)}$의 직기약 표현의 목록 $V^{(k,1)}, \dots, V^{(k,N_k)}$를 잡는다. $N_k$는 $Q^{(k)}$의 양근의 개수이다. 이들을 [[extension-by-zero-from-a-subquiver|영으로 늘린 표현]] $V^{(k,l)}|^{Q}$를 모두 늘어놓은 것이 구하는 목록임을 보이자. 직기약가군과 직기약 표현의 (5)의 (iii)에 의해 모두 직기약 표현이다. $k$가 다르면 차원이 $0$이 아닌 꼭짓점이 서로 다른 성분에 있으므로 동형이 아니고, $k$가 같고 $l$이 다르면 부분 퀴버의 표현을 영으로 늘리기의 (2)의 (i)에 의해 동형이 아니다.

$V$가 $Q$의 직기약 표현이라 하자. 부분 퀴버의 표현을 영으로 늘리기의 (4)의 (ii)에 의해 $V$는 $V^{[C_1]}, \dots, V^{[C_r]}$의 내부 직합이다. $V$는 직기약 표현이므로 이 가운데 영표현이 아닌 것은 하나뿐이다. 그것이 $V^{[C_k]}$이면 $V = V^{[C_k]} \cong (V|_{Q^{(k)}})|^{Q}$이다. 직기약가군과 직기약 표현의 (5)의 (i)과 (iii)에 의해 $V|_{Q^{(k)}}$는 $Q^{(k)}$의 직기약 표현이므로 어떤 $V^{(k,l)}$과 동형이고, $V \cong V^{(k,l)}|^{Q}$이다. 앞에서 어느 둘도 동형이 아님을 보였으므로 정확히 하나와 동형이다.

$Q$가 연결 퀴버이면 연결 성분은 $Q_0$ 하나이고 $Q[Q_0] = Q$이므로 특히 부분이 나온다.

**(2)의 증명.** (나) ⇒ (가)의 증명에서 만든 목록을 쓰자. 유한 표현형의 목록이 둘 있으면 동형인 것끼리 짝지어 전단사를 얻고 동형인 표현의 차원벡터는 같으므로, 어느 목록에서 보이든 같다. 목록의 길이는 $N_1 + \cdots + N_r$이다. $V^{(k,l)}|^{Q}$의 차원벡터는 $Q^{(k)}$의 양근을 $C_k$ 밖에서 $0$으로 늘린 것이고, 가브리엘 정리에 의해 $k$를 정하면 $l$은 $Q^{(k)}$의 양근과 하나씩 짝을 이룬다. 양근은 $0$이 아니므로 $k$가 다르면 늘린 벡터도 다르다. 따라서 $x \ge 0$이고 $q_Q(x) = 1$인 $x$가 정확히 이렇게 늘린 벡터임을 보이면 된다.

$\alpha$가 $Q^{(k)}$의 양근이면 늘린 $\bar{\alpha}$는 $\bar{\alpha} \ge 0$이고 (ㄱ)에 의해 $q_Q(\bar{\alpha}) = 1$이다. 거꾸로 $x \ge 0$이고 $q_Q(x) = 1$이라 하자. $q_{Q^{(k)}}(x^{(k)})$는 정수이고 $x^{(k)} \ne 0$이면 양수이므로 $1$ 이상이다. (ㄱ)에 의해 이 값들의 합이 $1$이므로 $x^{(k)} \ne 0$인 $k$는 정확히 하나이고, 그 $k$에서 $q_{Q^{(k)}}(x^{(k)}) = 1$, $x^{(k)} \ge 0$이다. 곧 $x^{(k)}$는 $Q^{(k)}$의 양근이고 $x$는 그것을 늘린 것이다.

**(3)의 증명.** (1)에 의해 (마)가 성립하지 않으므로 유클리드 퀴버의 직기약 표현은 끝없이 많다의 (3)에 의해 그런 열이 있다.

**(4)의 증명.** 오일러 형식과 티츠 형식의 (2)의 (ii)에 의해 $q_{Q'} = q_Q$이고 $q_Q$의 정의에는 체가 나오지 않는다. 따라서 (다)는 $(Q, F)$와 $(Q', F')$에서 같은 조건이고, (1)에 의해 유한 표현형이라는 것도 같다. 그때 (2)에 의해 $N$은 $x \ge 0$이고 $q_Q(x) = 1$인 $x$의 개수이므로 같다.
:::

## 예시와 반례

:::example[부분공간 퀴버는 셋까지만]
$n$-부분공간 퀴버의 바탕 그래프는 꼭짓점 하나가 $n$개와 이어진 그래프입니다. $n = 1, 2, 3$이면 $\mathrm{A}_2$, $\mathrm{A}_3$, $\mathrm{D}_4$이고 직기약 표현은 $3$, $6$, $12$개입니다. $n = 4$이면 $\tilde{\mathrm{D}}_4$이고 $n \ge 5$이면 그것을 부분그래프로 가지므로 유한 표현형이 아닙니다. 부분공간의 배치를 유한 개의 조각으로 분류하는 일은 부분공간이 세 개일 때까지만 됩니다.
:::

:::example[가지의 길이로 보는 경계]
한 꼭짓점에서 꼭짓점이 $1$개, $2$개, $4$개인 가지 셋이 나온 나무는 꼭짓점이 $8$개이고 $\mathrm{E}_8$입니다. 마지막 가지에 꼭짓점을 하나 더 이으면 $\tilde{\mathrm{E}}_8$이 됩니다. 앞의 것에는 직기약 표현이 $120$개이고, 뒤의 것에는 끝없이 많습니다. 꼭짓점 하나의 차이로 유한과 무한이 갈립니다.
:::

:::example[연결되지 않은 퀴버]
$1 \to 2$와 떨어진 꼭짓점 $3$으로 된 퀴버의 연결 성분은 $\mathrm{A}_2$형과 $\mathrm{A}_1$형이고, 직기약 표현은 $3 + 1 = 4$개입니다. $q(x) = x_1^2 + x_2^2 + x_3^2 - x_1x_2$의 값이 $1$인 $0$ 이상의 벡터도 $(1, 0, 0)$, $(0, 1, 0)$, $(1, 1, 0)$, $(0, 0, 1)$ 넷입니다. 이 퀴버는 연결 퀴버가 아니므로 딘킨 퀴버라 부르지 않지만 유한 표현형입니다.
:::

:::counterexample[원소가 두 개인 체에서도 유한 표현형이 아닌 크로네커 퀴버]
$\mathbb{F}_2$ 위에서는 차원벡터를 정하면 표현이 유한 개뿐입니다. 그래도 크로네커 퀴버는 $\mathbb{F}_2$ 위에서 유한 표현형이 아닙니다. 단순 퀴버가 아니므로 (마)가 깨집니다. $q(1, 1) = 1 + 1 - 2 = 0$이므로 (라)도 깨집니다. 차원벡터마다 유한 개라는 것과 모두 합해 유한 개라는 것은 다른 말입니다.
:::

## 확인 질문

:::check[딘킨 도형에는 $\mathrm{B}_\ell$, $\mathrm{C}_\ell$, $\mathrm{F}_4$, $\mathrm{G}_2$ 도 있는데 왜 목록에 없을까요?]
이 도형들에는 두 꼭짓점을 잇는 겹선이 있습니다. 퀴버에서 두 꼭짓점 사이에 화살표를 둘 이상 놓으면 단순 퀴버가 아니게 되어 (마)가 깨지고, 직기약 표현은 끝없이 많습니다. 겹선은 길이가 다른 두 근의 관계를 나타내는데, 퀴버의 티츠 형식에서는 고리가 없는 꼭짓점의 단위벡터가 모두 값이 $1$로 같습니다.
:::

:::check[유한 표현형인 퀴버의 부분 퀴버도 유한 표현형일까요?]
그렇습니다. 조건 (마)로 보면 바로 나옵니다. 단순 퀴버의 부분 퀴버는 단순 퀴버이고, 부분 퀴버의 바탕 그래프에 유클리드 그래프가 들어 있으면 처음 퀴버의 바탕 그래프에도 들어 있습니다. 표현으로 보아도 됩니다. 부분 퀴버의 직기약 표현을 영으로 늘리면 동형이 아닌 것끼리는 동형이 아닌 직기약 표현이 되므로, 부분 퀴버의 직기약 표현이 더 많을 수 없습니다.
:::
