---
title: 들어올림의 유일성
title_en: Uniqueness of Lifts
aliases: [들어올림은 한 점에서 정해진다, 연결공간 위의 들어올림, unique lifting, uniqueness of lifts]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 피복 사상을 통한 같은 연속함수의 두 들어올림에 대하여, 값이 같은 점의 집합과 값이 다른 점의 집합은 둘 다 열린집합이다. 그래서 정의역이 연결공간이면 두 들어올림은 한 점에서 값이 같기만 하면 전체에서 같다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, family-of-sets, topological-space, topology-examples, continuous-map, homeomorphism, connected-space, product-topology, maps-into-a-product, covering-map]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Theorem 2.12 (Lifting Theorem) 의 (1)과 그 증명, p. 8"
    checked: original
    note: "출처 Theorem 2.12 의 (1)은 B 가 연결이면 f(b₀) = x₀ = p(y₀) 를 지키는 f 의 들어올림 (B, b₀) → (Y, y₀) 가 많아야 하나라는 것이다. 증명은 두 들어올림의 값이 같은 점의 집합과 다른 점의 집합이 둘 다 열려 있다는 것을 보인다. 이 항목의 (1), (2)와 같은 진술과 같은 길이고, 이 항목은 고르게 덮인 열린집합 위의 판의 족(covering-map)으로 같은 판과 다른 판을 가른다. 출처는 이 증명에서 evenly covered neighborhood 를 두 번 'evenly neighborhood' 로 적는다."
  - ref: fuglede-basic-topology
    loc: "Proofs of lifting lemmas 절의 Lemma path-lifting-lemma 의 증명, 유일성 부분, content/homotopy.tex:438–442"
    checked: original
    note: "출처는 경로 들어올림의 유일성을 [0, 1] 을 나눈 작은 구간마다 연결 집합의 상이 한 조각에 든다는 것으로 보인다. 같은 결론을 이 항목은 정의역 전체의 연결성으로 한꺼번에 얻는다(path-lifting 의 (1)이 이 항목의 (2)를 쓴다)."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
피복 사상, 고르게 덮인 열린집합, 판의 족, 들어올림은 [[covering-map|피복 사상]]의 것이고, 연결공간은 [[connected-space|연결공간]]의 것이다. 아래에서 $p : Y \to X$는 피복 사상이고, $Z$는 위상공간이며, $f : Z \to X$는 연속이고, $\tilde f_1, \tilde f_2 : Z \to Y$는 $f$의 들어올림이다. 곧 $\tilde f_1$, $\tilde f_2$는 연속이고 $p \circ \tilde f_1 = p \circ \tilde f_2 = f$이다.
$$
A = \{z \in Z : \tilde f_1(z) = \tilde f_2(z)\}
$$
로 둔다.

1. (같은 곳과 다른 곳은 열려 있다) $A$와 $Z - A$는 둘 다 $Z$의 열린집합이다.
2. (연결공간 위의 유일성) $Z$가 연결공간이면 $A = \emptyset$이거나 $A = Z$이다. 따라서 $Z$가 연결공간이고 $Z$의 한 점 $z_0$에서 $\tilde f_1(z_0) = \tilde f_2(z_0)$이면 $\tilde f_1 = \tilde f_2$이다.
:::

:::english
Covering maps, evenly covered open sets, families of sheets and lifts are as in the entry on covering maps, and connected spaces as in the entry on connected spaces. Below, $p : Y \to X$ is a covering map, $Z$ is a topological space, $f : Z \to X$ is continuous, and $\tilde f_1, \tilde f_2 : Z \to Y$ are lifts of $f$; that is, $\tilde f_1$ and $\tilde f_2$ are continuous and $p \circ \tilde f_1 = p \circ \tilde f_2 = f$. Let
$$
A = \{z \in Z : \tilde f_1(z) = \tilde f_2(z)\}.
$$

1. (Where they agree and where they differ are open) $A$ and $Z - A$ are both open sets of $Z$.
2. (Uniqueness on a connected space) If $Z$ is connected, then $A = \emptyset$ or $A = Z$. Hence if $Z$ is connected and $\tilde f_1(z_0) = \tilde f_2(z_0)$ at one point $z_0$ of $Z$, then $\tilde f_1 = \tilde f_2$.
:::

## 직관

$f(z)$ 둘레의 고르게 덮인 열린집합 위에서 $Y$는 서로 떨어진 판들로 나뉩니다. 두 들어올림이 점 $z$에서 같은 판에 있으면 $z$ 근처에서도 같은 판에 머물고, 한 판 위에서 $p$는 단사이므로 아래의 값 $f$가 같으면 위의 값도 같습니다. 두 들어올림이 $z$에서 다른 판에 있으면 $z$ 근처에서도 서로 다른 판에 머물러 결코 만나지 않습니다. 그래서 "같다"와 "다르다"가 모두 점의 둘레로 번지고, 끊기지 않은 정의역 위에서는 둘 중 하나가 전체를 차지합니다.

가정이 쓰이는 곳은 둘입니다. 판들이 서로소이고 판 위에서 $p$가 단사라는 것(피복 사상)이 (1)을 주고, 정의역이 연결이라는 것이 (1)에서 (2)로 넘어가게 합니다. 아래 두 반례가 각각을 뺀 경우입니다.

## 증명

:::idea
$z$에서 $\tilde f_1(z)$와 $\tilde f_2(z)$가 드는 판 $V_1$, $V_2$를 잡고, 두 들어올림이 각각 그 판에 머무는 $z$의 열린 근방을 본다. $V_1 = V_2$이면 판 위의 $p$가 단사라서 근방 전체에서 값이 같고, $V_1 \ne V_2$이면 두 판이 서로소라서 근방 전체에서 값이 다르다.
:::

:::hint
$z$에서 $\tilde f_1(z) = \tilde f_2(z)$이면 두 값을 품는 판은 같은 하나입니다([[covering-map|피복 사상]]의 (1)의 (i)). $\tilde f_1(z) \ne \tilde f_2(z)$이면 두 값을 품는 판이 같을 수 없는 까닭을 판 위의 $p$의 단사로 찾으십시오.
:::

:::proof
**(1).** $z \in Z$라 하고 $x = f(z)$로 두자. 피복 사상의 정의의 (iii)에 의해 $x \in U$이고 고르게 덮인 $X$의 열린집합 $U$가 있고, $U$ 위의 판의 족 $\mathcal{V}$가 있다. $y_1 = \tilde f_1(z)$, $y_2 = \tilde f_2(z)$로 두면 $p(y_1) = p(y_2) = x \in U$이므로 $y_1, y_2 \in p^{-1}(U)$이고, [[covering-map|피복 사상]]의 (1)의 (i)에 의해 $y_1 \in V_1$, $y_2 \in V_2$인 $V_1, V_2 \in \mathcal{V}$가 있다. 판의 족의 조건 (a)에 의해 $V_1$, $V_2$는 $Y$의 열린집합이고 $\tilde f_1$, $\tilde f_2$는 연속이므로,
$$
N = \tilde f_1^{-1}(V_1) \cap \tilde f_2^{-1}(V_2)
$$
는 [[topological-space]]의 정의의 (iii)에 의해 $Z$의 열린집합이고 $z \in N$이다. $z' \in N$이면 $\tilde f_1(z') \in V_1$, $\tilde f_2(z') \in V_2$이고 $p(\tilde f_1(z')) = p(\tilde f_2(z')) = f(z')$이다.

- $z \in A$이면 $y_1 = y_2$이므로 (1)의 (i)의 하나뿐임에 의해 $V_1 = V_2$이다. $z' \in N$이면 $\tilde f_1(z')$와 $\tilde f_2(z')$는 판 $V_1$의 두 점이고 $p$의 값이 같다. 판의 족의 조건 (d)에 의해 $p|_{V_1}$은 단사이므로 $\tilde f_1(z') = \tilde f_2(z')$, 곧 $z' \in A$이다. 따라서 $N \subseteq A$이다.
- $z \notin A$이면 $y_1 \ne y_2$이다. $V_1 = V_2$라면 $y_1$, $y_2$는 판 $V_1$의 서로 다른 두 점이고 $p(y_1) = p(y_2)$이므로 $p|_{V_1}$이 단사라는 것과 어긋난다. 따라서 $V_1 \ne V_2$이고, 판의 족의 조건 (b)에 의해 $V_1 \cap V_2 = \emptyset$이다. $z' \in N$이면 $\tilde f_1(z') \in V_1$, $\tilde f_2(z') \in V_2$이므로 $\tilde f_1(z') \ne \tilde f_2(z')$, 곧 $z' \in Z - A$이다. 따라서 $N \subseteq Z - A$이다.

$A$의 모든 점과 $Z - A$의 모든 점에 대하여 그 점을 품고 그 집합에 포함되는 열린집합이 있으므로, [[topological-space]]의 (3)에 의해 $A$와 $Z - A$는 열린집합이다.

**(2).** $Z$가 연결공간이라 하자. [[connected-space|연결공간]]의 (3)에 의해 $Z$는 $Z$의 연결 부분집합이다. (1)에 의해 $A$와 $Z - A$는 $Z$의 열린집합이고, $A \cap (Z - A) = \emptyset$, $A \cup (Z - A) = Z$이다. [[connected-space|연결공간]]의 (4)의 (ii)에 의해 $Z \subseteq A$이거나 $Z \subseteq Z - A$이다. 앞의 경우 $A = Z$이고, 뒤의 경우 $A = \emptyset$이다. $z_0 \in A$이면 $A \ne \emptyset$이므로 $A = Z$이고, 곧 $Z$의 모든 점에서 $\tilde f_1$과 $\tilde f_2$의 값이 같으므로 $\tilde f_1 = \tilde f_2$이다.
:::

## 예시와 반례

:::example[두 겹의 직선 위의 들어올림]
[[covering-map|피복 사상]]의 (4)를 $X = \mathbb{R}$, $D = \{0, 1\}$에 쓴 피복 사상 $p : \mathbb{R} \times \{0, 1\} \to \mathbb{R}$과 연결공간 $Z = \mathbb{R}$, $f$를 $\mathbb{R}$의 항등함수라 합시다. $z$에서의 값이 $(z, 0)$인 함수 $\tilde f_1$과 $(z, 1)$인 함수 $\tilde f_2$는 [[maps-into-a-product]]의 (4)의 (i)에 의해 연속이고 $p$를 거치면 $f$가 되므로 $f$의 들어올림입니다. 둘은 어느 점에서도 값이 같지 않아 $A = \emptyset$입니다. (2)에 의해 $f$의 들어올림 가운데 $0$에서의 값이 $(0, 0)$인 것은 $\tilde f_1$ 하나뿐입니다.
:::

:::counterexample[두 점 이산공간 위의 두 들어올림]
같은 $p$와 $Z = \{0, 1\}$에 이산위상을 주고, $f : Z \to \mathbb{R}$를 값이 모두 $0$인 함수라 합시다. 값이 모두 $(0, 0)$인 $\tilde f_1$과, $\tilde f_2(0) = (0, 0)$, $\tilde f_2(1) = (0, 1)$인 $\tilde f_2$는 [[continuous-map]]의 (3)에 의해 연속이고 $p$를 거치면 $f$가 되므로 $f$의 들어올림입니다. 둘은 $0$에서 같고 $1$에서 다르므로 $A = \{0\}$입니다. (1)대로 $A$와 $Z - A$는 열려 있지만, $Z$는 연결공간이 아니므로([[connected-space|연결공간]]의 (5)의 (iii)) (2)의 결론이 성립하지 않습니다.
:::

:::counterexample[직선의 곱에서의 사영]
$\mathbb{R} \times \mathbb{R}$에 곱위상을 주고 $(x, y)$를 $x$로 보내는 사영을 $q : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$이라 합시다. $q$는 연속인 전사입니다([[maps-into-a-product]]의 (1)의 (i), [[product-topology|두 공간의 곱위상]]의 (6)의 (c)). 연결공간 $\mathbb{R}$ 위에서 $x$를 $(x, 0)$으로 보내는 함수와 $(x, x)$로 보내는 함수는 [[maps-into-a-product]]의 (4)의 (i)에 의해 연속이고 $q$를 거치면 둘 다 $\mathbb{R}$의 항등함수가 됩니다. 둘은 $0$에서 값이 $(0, 0)$으로 같고 $1$에서 $(1, 0) \ne (1, 1)$로 다릅니다. 이 둘에 대하여 (2)의 결론이 성립하지 않으므로, 이 정리에 의해 $q$는 피복 사상이 아닙니다. 판 위에서 단사라는 조건이 없으면 같은 출발점에서 다른 방향으로 갈 수 있습니다.
:::

## 확인 질문

:::check[$Z$가 연결공간이고 $f$가 상수함수이면 $f$의 들어올림은 어떤 함수인가?]
상수함수입니다. $f$의 값이 모두 $x$이고 $\tilde f$가 들어올림이라 합시다. $Z = \emptyset$이면 따질 것이 없습니다. $z_0 \in Z$가 있으면 $y_0 = \tilde f(z_0)$이고 $p(y_0) = x$이므로, 값이 모두 $y_0$인 함수 $Z \to Y$는 [[continuous-map]]의 (2)에 의해 연속이고 $p$를 거치면 $f$가 되는 들어올림입니다. 두 들어올림은 $z_0$에서 값이 같으므로 (2)에 의해 $\tilde f$는 이 상수함수와 같습니다.
:::

:::check[(1)의 증명에서 두 판 $V_1$, $V_2$를 다른 고르게 덮인 열린집합에서 잡으면 무엇이 잘못되는가?]
판의 족의 조건 (b)의 서로소와 (1)의 (i)의 하나뿐임은 한 판의 족 안에서만 말하는 것입니다. 서로 다른 판의 족에서 잡은 두 판은 서로 다른 집합이어도 겹칠 수 있으므로, $y_1 \ne y_2$일 때 근방 $N$ 위에서 값이 다르다는 결론을 얻지 못합니다. 그래서 증명은 $f(z)$를 품는 열린집합 $U$ 하나와 그 위의 판의 족 $\mathcal{V}$ 하나에서 두 판을 잡습니다.
:::
